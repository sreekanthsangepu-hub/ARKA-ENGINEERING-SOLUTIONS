'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, FileCheck2, Loader2, Lock, ShieldCheck } from 'lucide-react';
import {
  rfqSubmissionSchema,
  type RfqFormValues,
  type RfqSubmissionInput,
} from '@/lib/validation';
import { CadDropzone } from '@/components/forms/CadDropzone';

export interface NdaCadRfqFormProps {
  defaultServiceSlug?: string;
  defaultCountry?: 'US' | 'EU' | 'UK' | 'IN';
  defaultEngagement?: 'pilot_project' | 'dedicated_cad_seat' | 'concept_to_manufacturing';
}

interface RfqApiResponse {
  status: 'created' | 'accepted';
  rfqId?: string;
  ndaReceiptId?: string;
  ndaTimestampUtc?: string;
  assignedDesk?: string;
  outboxEvents?: string[];
  message?: string;
}

const ENGAGEMENT_OPTIONS: readonly {
  value: RfqSubmissionInput['engagementModel'];
  label: string;
}[] = [
  { value: 'pilot_project', label: 'Pilot Engineering Package (Fixed Scope)' },
  { value: 'dedicated_cad_seat', label: 'Dedicated CAD Seat (Monthly Engineer)' },
  { value: 'concept_to_manufacturing', label: 'Concept-to-Manufacturing Partner Fulfillment' },
];

const CAD_PLATFORM_OPTIONS: readonly {
  value: RfqSubmissionInput['cadPlatform'];
  label: string;
}[] = [
  { value: 'solidworks', label: 'SolidWorks (SLDPRT / SLDASM / SLDDRW)' },
  { value: 'inventor', label: 'Autodesk Inventor (IPT / IAM / IDW)' },
  { value: 'creo', label: 'PTC Creo Parametric (PRT / ASM / DRW)' },
  { value: 'solid_edge', label: 'Siemens Solid Edge (PAR / PSM / DFT)' },
  { value: 'siemens_nx', label: 'Siemens NX (PRT)' },
  { value: 'autocad', label: 'AutoCAD Mechanical (DWG / DXF)' },
  { value: 'ansys', label: 'ANSYS Mechanical / Fluent (FEA & CFD)' },
  { value: 'neutral_step_iges', label: 'Neutral Formats (STEP / IGES / Parasolid)' },
];

const TURNAROUND_OPTIONS: readonly {
  value: NonNullable<RfqSubmissionInput['turnaroundWindow']>;
  label: string;
}[] = [
  { value: '48_hours', label: 'Urgent (48-Hour First Pass)' },
  { value: '1_week', label: 'Standard (5–7 Business Days)' },
  { value: 'ongoing_retainer', label: 'Ongoing Monthly Capacity' },
];

const GDNT_OPTIONS: readonly {
  value: NonNullable<RfqSubmissionInput['gdntStandard']>;
  label: string;
}[] = [
  { value: 'asme_y14_5', label: 'ASME Y14.5-2018 (USA / North America)' },
  { value: 'iso_gps_din', label: 'ISO GPS / DIN EN ISO (Europe)' },
  { value: 'bs_8888', label: 'BS 8888 (United Kingdom)' },
  { value: 'unsure', label: 'Advise Best Standard for Manufacturing' },
];

export function NdaCadRfqForm({
  defaultServiceSlug,
  defaultCountry = 'US',
  defaultEngagement = 'pilot_project',
}: NdaCadRfqFormProps) {
  const [formIssuedAt, setFormIssuedAt] = useState<string>('');
  const [confirmation, setConfirmation] = useState<RfqApiResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/v1/health', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { formNonce?: string } | null) => {
        if (!active) return;
        setFormIssuedAt(data?.formNonce ?? String(Date.now()));
      })
      .catch(() => {
        if (!active) return;
        setFormIssuedAt(String(Date.now()));
      });

    return () => {
      active = false;
    };
  }, []);

  const defaultStandard: NonNullable<RfqSubmissionInput['gdntStandard']> =
    defaultCountry === 'EU'
      ? 'iso_gps_din'
      : defaultCountry === 'UK'
        ? 'bs_8888'
        : 'asme_y14_5';

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<RfqFormValues, unknown, RfqSubmissionInput>({
    resolver: zodResolver(rfqSubmissionSchema),
    defaultValues: {
      country: defaultCountry,
      engagementModel: defaultEngagement,
      cadPlatform: 'solidworks',
      serviceSlug: defaultServiceSlug ?? '',
      turnaroundWindow: '1_week',
      gdntStandard: defaultStandard,
      files: [],
      gdprMarketingOptIn: false,
      company_fax_number: '',
      website_url: '',
    },
  });

  const onSubmit = async (data: RfqSubmissionInput) => {
    setSubmitError(null);
    try {
      const res = await fetch('/api/v1/rfq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': crypto.randomUUID(),
        },
        body: JSON.stringify({
          ...data,
          formIssuedAt: formIssuedAt || String(Date.now()),
        }),
      });

      const payload = (await res.json()) as RfqApiResponse;
      if (!res.ok) {
        setSubmitError(payload.message ?? 'Please review the highlighted engineering fields.');
        return;
      }

      setConfirmation(payload);
      reset({
        country: data.country,
        engagementModel: data.engagementModel,
        cadPlatform: data.cadPlatform,
        serviceSlug: data.serviceSlug ?? '',
        turnaroundWindow: data.turnaroundWindow,
        gdntStandard: data.gdntStandard,
        files: [],
        gdprMarketingOptIn: false,
        company_fax_number: '',
        website_url: '',
      });
    } catch {
      setSubmitError(
        'Network error submitting your RFQ. Email sreekanth@arkaengineeringsolutions.com or call +91 9030752525.'
      );
    }
  };

  if (confirmation) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#0F2942]/40 bg-[#0B192C] p-6 text-white shadow-xl sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
          <div className="space-y-3">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-[#CBD5E1]">
              Mutual NDA Logged &amp; RFQ Assigned
            </p>
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
              Engineering Desk Confirmation
            </h3>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              A lead mechanical engineer from our {confirmation.assignedDesk ?? 'Global'} desk will
              respond with an itemized scope &amp; query sheet within 15 minutes during desk hours.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 rounded-xl border border-white/15 bg-[#11223A] p-5 sm:grid-cols-2">
          <div>
            <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase text-[#94A3B8]">
              RFQ Reference ID
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-white">
              {confirmation.rfqId ?? 'ACCEPTED'}
            </dd>
          </div>
          <div>
            <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase text-[#94A3B8]">
              Mutual NDA Receipt ID
            </dt>
            <dd className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-white">
              {confirmation.ndaReceiptId ?? 'NDA-LOGGED'}
            </dd>
          </div>
          {confirmation.ndaTimestampUtc && (
            <div className="sm:col-span-2">
              <dt className="font-[family-name:var(--font-mono)] text-[11px] uppercase text-[#94A3B8]">
                NDA Execution Timestamp (UTC)
              </dt>
              <dd className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1]">
                {confirmation.ndaTimestampUtc}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#94A3B8]">
          <span>
            Direct escalation:{' '}
            <a
              href="mailto:sreekanth@arkaengineeringsolutions.com"
              className="text-white underline"
            >
              sreekanth@arkaengineeringsolutions.com
            </a>{' '}
            · +91 9030752525
          </span>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-white/25 px-5 text-xs font-semibold text-white hover:border-[#1D5BD6]"
          >
            Submit Another CAD Package
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#0F172A] shadow-lg sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div>
          <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold uppercase tracking-wider text-[#0F2942]">
            <Lock className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
            NDA-Protected CAD RFQ Desk
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#0B192C] sm:text-2xl">
            Request an Itemized Engineering Quote
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6F8FB] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#0F2942]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
          Two-Engineer QA
        </span>
      </div>

      {/* Honeypots */}
      <div aria-hidden="true" className="hidden">
        <input type="text" tabIndex={-1} autoComplete="off" {...register('company_fax_number')} />
        <input type="text" tabIndex={-1} autoComplete="off" {...register('website_url')} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="rfq-fullName" className="block text-xs font-semibold text-[#0F172A]">
            Full Name *
          </label>
          <input
            id="rfq-fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Marcus Vance"
            {...register('fullName')}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
          />
          {errors.fullName && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rfq-companyName" className="block text-xs font-semibold text-[#0F172A]">
            Company / OEM Name *
          </label>
          <input
            id="rfq-companyName"
            type="text"
            autoComplete="organization"
            placeholder="e.g. Apex Automation Systems"
            {...register('companyName')}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
          />
          {errors.companyName && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.companyName.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="rfq-workEmail" className="block text-xs font-semibold text-[#0F172A]">
            Work Email *
          </label>
          <input
            id="rfq-workEmail"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            {...register('workEmail')}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
          />
          {errors.workEmail && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.workEmail.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label htmlFor="rfq-country" className="block text-xs font-semibold text-[#0F172A]">
              Region *
            </label>
            <select
              id="rfq-country"
              {...register('country')}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
            >
              <option value="US">USA</option>
              <option value="EU">Europe</option>
              <option value="UK">UK</option>
              <option value="IN">India</option>
            </select>
          </div>

          <div className="col-span-2">
            <label htmlFor="rfq-phone" className="block text-xs font-semibold text-[#0F172A]">
              Direct Phone *
            </label>
            <input
              id="rfq-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 312 555 0198"
              {...register('phone')}
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
            />
            {errors.phone && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="rfq-engagement" className="block text-xs font-semibold text-[#0F172A]">
            Engagement Model *
          </label>
          <select
            id="rfq-engagement"
            {...register('engagementModel')}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
          >
            {ENGAGEMENT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rfq-cadPlatform" className="block text-xs font-semibold text-[#0F172A]">
            Native CAD / FEA Platform *
          </label>
          <select
            id="rfq-cadPlatform"
            {...register('cadPlatform')}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
          >
            {CAD_PLATFORM_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rfq-turnaround" className="block text-xs font-semibold text-[#0F172A]">
            Target Turnaround
          </label>
          <select
            id="rfq-turnaround"
            {...register('turnaroundWindow')}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
          >
            {TURNAROUND_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rfq-gdnt" className="block text-xs font-semibold text-[#0F172A]">
            Drawing / GD&amp;T Standard
          </label>
          <select
            id="rfq-gdnt"
            {...register('gdntStandard')}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
          >
            {GDNT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="rfq-summary" className="block text-xs font-semibold text-[#0F172A]">
          Technical Scope, Part Count &amp; Target Deliverables *
        </label>
        <textarea
          id="rfq-summary"
          rows={3}
          placeholder="Describe assemblies, tolerances (ASME Y14.5 / ISO GPS), material specs, or PDM/template requirements..."
          {...register('projectSummary')}
          className="mt-1.5 w-full rounded-lg border border-[#E2E8F0] bg-white p-3.5 text-sm text-[#0F172A] focus:border-[#0F2942] focus:outline-none"
        />
        {errors.projectSummary && (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.projectSummary.message}
          </p>
        )}
      </div>

      <Controller
        name="files"
        control={control}
        render={({ field }) => (
          <CadDropzone
            files={field.value ?? []}
            onChange={field.onChange}
            disabled={isSubmitting}
            error={errors.files?.message}
          />
        )}
      />

      {/* Mutual NDA Gate + Optional GDPR Marketing Consent */}
      <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F6F8FB] p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            {...register('ndaAccepted')}
            className="mt-1 h-5 w-5 shrink-0 accent-[#0F2942]"
          />
          <span className="text-xs leading-relaxed text-[#0F172A]">
            <strong className="inline-flex items-center gap-1 text-[#0B192C]">
              <FileCheck2 className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
              Mutual NDA Acceptance (Required):
            </strong>{' '}
            I confirm Arka Engineering Solutions maintains strict non-disclosure over all uploaded
            CAD models, STEP/IGES files, and IP prior to scoping, and will generate a timestamped
            NDA receipt ID on submission.
          </span>
        </label>
        {errors.ndaAccepted && (
          <p role="alert" className="text-xs font-medium text-red-600">
            {errors.ndaAccepted.message}
          </p>
        )}

        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            {...register('gdprMarketingOptIn')}
            className="mt-1 h-5 w-5 shrink-0 accent-[#0F2942]"
          />
          <span className="text-xs leading-relaxed text-[#475569]">
            (Optional) Send quarterly engineering capability notes &amp; EU/US capacity updates.
          </span>
        </label>
      </div>

      {submitError && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1D5BD6] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1648AD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Encrypting &amp; Generating NDA Receipt...</span>
          </>
        ) : (
          <span>Submit NDA-Protected RFQ</span>
        )}
      </button>
    </form>
  );
}
