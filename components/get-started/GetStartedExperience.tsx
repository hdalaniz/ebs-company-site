"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  GetStartedError,
  GetStartedSuccess,
} from "@/components/get-started/GetStartedResult";
import { buttonLinkVariants } from "@/components/marketing/ButtonLink";
import {
  trackCommercialRouteReturned,
  trackInsightHandoffArrived,
  trackQualificationFailed,
  trackQualificationStarted,
  trackQualificationSubmitted,
} from "@/lib/analytics";
import type { GetStartedContext } from "@/lib/attribution";
import { CUSTOMER_MESSAGES } from "@/lib/commercial-leads/types";
import {
  createDraft,
  PRODUCT_INTERESTS,
  TRADES,
  WEBSITE_SITUATIONS,
  withProductInterest,
  type ProductInterest,
  type QualificationDraft,
  type Trade,
  type WebsiteSituation,
} from "@/lib/get-started/model";
import {
  parsePublicError,
  parsePublicSuccess,
} from "@/lib/get-started/public-response";
import {
  firstInvalidField,
  validateQualification,
  type QualificationField,
  type QualificationFieldErrors,
} from "@/lib/get-started/validate";
import { cn } from "@/lib/cn";

type GetStartedExperienceProps = {
  initialProduct: ProductInterest;
  productQuery: ProductInterest | null;
  attribution: GetStartedContext;
};

const inputClass =
  "mt-2 w-full min-h-11 rounded-lg border border-navy/15 bg-white px-3 py-2.5 text-base text-ink outline-none focus-visible:border-teal focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2";

function newSubmissionToken(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return "00000000-0000-4000-8000-000000000000";
}

/**
 * Single-page consultation form. POST body remains byte-compatible with
 * `/api/get-started` (same fields, productInterest values, attribution).
 */
export function GetStartedExperience({
  initialProduct,
  productQuery,
  attribution,
}: GetStartedExperienceProps) {
  const [draft, setDraft] = useState<QualificationDraft>(() =>
    createDraft(initialProduct),
  );
  const [errors, setErrors] = useState<QualificationFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof parsePublicSuccess>>(
    null,
  );
  const [submissionToken] = useState(newSubmissionToken);
  const startedTracked = useRef(false);
  const handoffTracked = useRef(false);
  const focusFieldRef = useRef<QualificationField | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const baseId = useId();
  const summaryId = `${baseId}-validation-summary`;

  const analyticsBase = {
    product: draft.productInterest,
    source: attribution.source,
    recommendation: attribution.recommendationCategory ?? undefined,
    ref: attribution.opportunityRef ?? undefined,
  };

  const errorEntries = (
    Object.entries(errors) as Array<[QualificationField, string]>
  ).filter(([, message]) => Boolean(message));

  useEffect(() => {
    if (result) {
      successHeadingRef.current?.focus();
    }
  }, [result]);

  useEffect(() => {
    const field = focusFieldRef.current;
    if (!field) return;
    focusFieldRef.current = null;
    const target = document.querySelector<HTMLElement>(
      `[data-field="${field}"]`,
    );
    target?.focus();
  }, [errors]);

  useEffect(() => {
    if (handoffTracked.current) return;
    if (!attribution.fromInsightResults) return;
    handoffTracked.current = true;
    trackInsightHandoffArrived({
      product: attribution.productInterest,
      source: attribution.source,
      recommendation: attribution.recommendationCategory ?? undefined,
      ref: attribution.opportunityRef ?? undefined,
    });
  }, [attribution]);

  function markStarted() {
    if (startedTracked.current) return;
    startedTracked.current = true;
    trackQualificationStarted({
      product: draft.productInterest,
      source: attribution.source,
      recommendation: attribution.recommendationCategory ?? undefined,
      ref: attribution.opportunityRef ?? undefined,
    });
  }

  function applyFieldErrors(fields: QualificationFieldErrors) {
    focusFieldRef.current = firstInvalidField(fields);
    setErrors(fields);
  }

  function update<K extends keyof QualificationDraft>(
    key: K,
    value: QualificationDraft[K],
  ) {
    markStarted();
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key as QualificationField]) return current;
      const next = { ...current };
      delete next[key as QualificationField];
      return next;
    });
  }

  async function submitRequest() {
    markStarted();
    const validation = validateQualification(draft);
    if (!validation.ok) {
      applyFieldErrors(validation.fields);
      setFormError(null);
      trackQualificationFailed({ ...analyticsBase, reason: "validation" });
      return;
    }

    setPending(true);
    setFormError(null);
    try {
      const response = await fetch("/api/get-started", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...validation.value,
          productQuery,
          source: attribution.source,
          recommendation: attribution.recommendationCategory,
          opportunityRef: attribution.opportunityRef,
          submissionToken,
        }),
      });
      const body: unknown = await response.json().catch(() => null);
      const success = parsePublicSuccess(body);
      if (!response.ok || !success) {
        const error = parsePublicError(body);
        setFormError(error.message);
        if (Object.keys(error.fields).length > 0) {
          applyFieldErrors(error.fields);
          trackQualificationFailed({ ...analyticsBase, reason: "validation" });
        } else if (response.status === 503) {
          trackQualificationFailed({
            ...analyticsBase,
            reason: "unavailable",
          });
        } else {
          trackQualificationFailed({ ...analyticsBase, reason: "network" });
        }
        return;
      }

      trackQualificationSubmitted({
        product: validation.value.productInterest,
        source: attribution.source,
        recommendation: attribution.recommendationCategory ?? undefined,
        ref: attribution.opportunityRef ?? undefined,
      });
      trackCommercialRouteReturned({
        product: validation.value.productInterest,
        source: attribution.source,
        recommendation: attribution.recommendationCategory ?? undefined,
        ref: attribution.opportunityRef ?? undefined,
        route: success.recommendedRoute,
      });
      setResult(success);
    } catch {
      setFormError(CUSTOMER_MESSAGES.upstream);
      trackQualificationFailed({ ...analyticsBase, reason: "network" });
    } finally {
      setPending(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    void submitRequest();
  }

  if (result) {
    return (
      <GetStartedSuccess result={result} headingRef={successHeadingRef} />
    );
  }

  return (
    <div data-initial-product={initialProduct} data-source={attribution.source}>
      <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
        RiseCurrent
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Request a consultation
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
        Tell us about your home-service business. Insight stays free to run.
        This form requests follow-up only — it does not take payment or book
        time.
      </p>

      <form
        className="ebs-card mt-8 space-y-8 p-5 sm:p-8"
        noValidate
        onSubmit={onSubmit}
        aria-busy={pending}
        aria-describedby={errorEntries.length > 0 ? summaryId : undefined}
      >
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          Your details
        </h2>
        <p className="!mt-2 text-sm leading-6 text-ink/70">
          Required fields are marked.
        </p>

        {errorEntries.length > 0 ? (
          <div
            id={summaryId}
            role="alert"
            aria-live="assertive"
            data-testid="get-started-validation-summary"
            className="rounded-xl border border-navy/20 bg-sky px-4 py-3 text-sm leading-6 text-ink"
          >
            Please fix {errorEntries.length}{" "}
            {errorEntries.length === 1 ? "field" : "fields"} highlighted below.
          </div>
        ) : null}

        <div className="space-y-6">
          <TextField
            id={`${baseId}-business-name`}
            field="businessName"
            label="Business name"
            required
            autoComplete="organization"
            value={draft.businessName}
            error={errors.businessName}
            onChange={(value) => update("businessName", value)}
          />
          <ChoiceField
            legend="Trade"
            name="trade"
            required
            value={draft.trade}
            error={errors.trade}
            options={TRADES.map((option) => ({
              value: option.value,
              label: option.label,
            }))}
            onChange={(value) => update("trade", value as Trade)}
          />
          <ChoiceField
            legend="Website situation"
            name="websiteSituation"
            required
            value={draft.websiteSituation}
            error={errors.websiteSituation}
            options={WEBSITE_SITUATIONS.map((option) => ({
              value: option.value,
              label: option.label,
              detail: option.detail,
            }))}
            onChange={(value) => {
              markStarted();
              const situation = value as WebsiteSituation;
              setDraft((current) => ({
                ...current,
                websiteSituation: situation,
                websiteUrl:
                  situation === "no-website" ? "" : current.websiteUrl,
              }));
              setErrors((current) => {
                const next = { ...current };
                delete next.websiteSituation;
                if (situation === "no-website") delete next.websiteUrl;
                return next;
              });
            }}
          />
          {draft.websiteSituation === "no-website" ? (
            <p className="text-sm leading-6 text-ink/75">
              No website is fine. You can continue.
            </p>
          ) : (
            <TextField
              id={`${baseId}-website`}
              field="websiteUrl"
              label="Website address"
              optional
              type="url"
              inputMode="url"
              autoComplete="url"
              value={draft.websiteUrl}
              error={errors.websiteUrl}
              hint="Leave this blank if you don't have a website."
              onChange={(value) => update("websiteUrl", value)}
            />
          )}
        </div>

        <div className="space-y-6 border-t border-navy/10 pt-8">
          <ChoiceField
            legend="What do you want to explore?"
            name="productInterest"
            required
            value={draft.productInterest}
            error={errors.productInterest}
            options={PRODUCT_INTERESTS.map((option) => ({
              value: option.value,
              label: option.label,
              detail: option.detail,
              id: `product-interest-${option.value}`,
            }))}
            onChange={(value) => {
              markStarted();
              setDraft((current) =>
                withProductInterest(current, value as ProductInterest),
              );
              setErrors((current) => {
                const next = { ...current };
                delete next.productInterest;
                return next;
              });
            }}
          />
          <TextField
            id={`${baseId}-problem`}
            field="biggestProblem"
            label="Biggest problem"
            optional
            multiline
            value={draft.biggestProblem}
            error={errors.biggestProblem}
            hint="Optional. A sentence is enough."
            onChange={(value) => update("biggestProblem", value)}
          />
        </div>

        <div className="space-y-6 border-t border-navy/10 pt-8">
          <TextField
            id={`${baseId}-contact-name`}
            field="contactName"
            label="Contact name"
            required
            autoComplete="name"
            value={draft.contactName}
            error={errors.contactName}
            onChange={(value) => update("contactName", value)}
          />
          <TextField
            id={`${baseId}-email`}
            field="email"
            label="Email"
            required
            type="email"
            inputMode="email"
            autoComplete="email"
            value={draft.email}
            error={errors.email}
            onChange={(value) => update("email", value)}
          />
          <TextField
            id={`${baseId}-phone`}
            field="phone"
            label="Phone"
            optional
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={draft.phone}
            error={errors.phone}
            onChange={(value) => update("phone", value)}
          />
        </div>

        {formError ? (
          <div>
            <GetStartedError message={formError} />
          </div>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="submit"
            className={cn(buttonLinkVariants.primary, "w-full sm:w-auto")}
            disabled={pending}
          >
            {pending ? "Sending…" : "Submit request"}
          </button>
        </div>
      </form>
    </div>
  );
}

function TextField({
  id,
  field,
  label,
  value,
  onChange,
  error,
  hint,
  required = false,
  optional = false,
  multiline = false,
  type = "text",
  autoComplete,
  inputMode,
}: {
  id: string;
  field: QualificationField;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  required?: boolean;
  optional?: boolean;
  multiline?: boolean;
  type?: "text" | "email" | "tel" | "url";
  autoComplete?: string;
  inputMode?: "email" | "tel" | "url" | "text";
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = `${id}-error`;
  const describedBy =
    [hintId, error ? errorId : null].filter(Boolean).join(" ") || undefined;
  const className = cn(inputClass, error && "border-navy-deep");
  const invalid = Boolean(error);
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink">
        {label}
        {required ? <span className="text-teal"> *</span> : null}
        {optional ? (
          <span className="font-medium text-muted"> (optional)</span>
        ) : null}
      </label>
      {hint ? (
        <p id={hintId} className="mt-1 text-sm leading-6 text-ink/65">
          {hint}
        </p>
      ) : null}
      {multiline ? (
        <textarea
          id={id}
          data-field={field}
          value={value}
          rows={3}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          className={className}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          data-field={field}
          type={type}
          value={value}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          aria-required={required || undefined}
          className={className}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-sm font-medium text-navy-deep"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ChoiceField({
  legend,
  name,
  value,
  options,
  onChange,
  error,
  required = false,
}: {
  legend: string;
  name: QualificationField;
  value: string;
  options: ReadonlyArray<{
    value: string;
    label: string;
    detail?: string;
    id?: string;
  }>;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}) {
  const errorId = useId();
  const invalid = Boolean(error);
  return (
    <fieldset
      aria-invalid={invalid || undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="text-sm font-semibold text-ink">
        {legend}
        {required ? <span className="text-teal"> *</span> : null}
      </legend>
      <div className="mt-3 space-y-2">
        {options.map((option, index) => {
          const selected = value === option.value;
          const id = option.id ?? `${name}-${option.value}`;
          return (
            <label
              key={option.value}
              htmlFor={id}
              className={cn(
                "flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3",
                selected
                  ? "border-teal bg-teal/10"
                  : "border-navy/15 bg-white hover:border-navy/30",
                invalid && !selected && "border-navy/25",
              )}
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                required={required}
                data-field={index === 0 ? name : undefined}
                aria-describedby={error ? errorId : undefined}
                className="mt-1 size-4 accent-teal"
                onChange={() => onChange(option.value)}
              />
              <span>
                <span className="block text-sm font-semibold text-ink">
                  {option.label}
                </span>
                {option.detail ? (
                  <span className="mt-1 block text-sm leading-6 text-muted">
                    {option.detail}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-2 text-sm font-medium text-navy-deep"
        >
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}
