import { z } from 'zod';
import { parsePhoneNumberFromString, type CountryCode } from 'libphonenumber-js';

export const REGEX = {
  FULL_NAME: /^[\p{L}\s'.-]{2,80}$/u,
  PHONE_E164: /^\+[1-9]\d{7,14}$/,
  REPEATED_DIGITS: /(\d)\1{6,}/,
  URL_DETECTOR: /https?:\/\/|www\./gi,
} as const;

export const CAD_FILE_EXT_REGEX = /\.(step|stp|iges|igs|sldprt|sldasm|dwg|dxf|pdf)$/i;

const BLOCKED_EMAIL_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'guerrillamail.com',
  '10minutemail.com',
  'yopmail.com',
]);

export const rfqCountrySchema = z.enum(['US', 'EU', 'UK', 'IN']);
export type RfqCountry = z.infer<typeof rfqCountrySchema>;

export const engagementModelSchema = z.enum([
  'pilot_project',
  'dedicated_cad_seat',
  'concept_to_manufacturing',
]);
export type EngagementModel = z.infer<typeof engagementModelSchema>;

export const cadPlatformSchema = z.enum([
  'solidworks',
  'inventor',
  'creo',
  'solid_edge',
  'siemens_nx',
  'autocad',
  'ansys',
  'neutral_step_iges',
]);
export type CadPlatform = z.infer<typeof cadPlatformSchema>;

export const rfqFileSchema = z.object({
  assetId: z.string().uuid().optional(),
  filename: z
    .string()
    .trim()
    .min(1)
    .max(180)
    .regex(/^[a-zA-Z0-9._\s()-]+$/, 'Filename contains invalid characters')
    .regex(CAD_FILE_EXT_REGEX, 'Allowed formats: .STEP, .STP, .IGES, .IGS, .SLDPRT, .SLDASM, .DWG, .DXF, .PDF'),
  byteSize: z
    .number()
    .int()
    .positive()
    .max(50 * 1024 * 1024, 'File exceeds 50 MB limit'),
  mimeType: z.string().trim().max(120).optional(),
});
export type RfqFileMeta = z.infer<typeof rfqFileSchema>;

export const ALLOWED_CAD_MIMES = new Set([
  'application/step',
  'application/sla',
  'model/step',
  'application/iges',
  'model/iges',
  'application/acad',
  'image/vnd.dwg',
  'image/vnd.dxf',
  'application/pdf',
  'application/octet-stream',
  '',
]);

export const uploadPresignSchema = z.object({
  filename: rfqFileSchema.shape.filename,
  byteSize: rfqFileSchema.shape.byteSize,
  mimeType: z
    .string()
    .trim()
    .max(120)
    .refine((m) => ALLOWED_CAD_MIMES.has(m.toLowerCase()), 'Unsupported CAD MIME type'),
});

export function normalizePhoneToE164(phone: string, country: RfqCountry): string | null {
  const trimmed = phone.trim();
  const fallbackCountry: CountryCode =
    country === 'US' ? 'US' : country === 'UK' ? 'GB' : country === 'IN' ? 'IN' : 'DE';
  const parsed = trimmed.startsWith('+')
    ? parsePhoneNumberFromString(trimmed)
    : parsePhoneNumberFromString(trimmed, fallbackCountry);

  if (!parsed || !parsed.isValid() || REGEX.REPEATED_DIGITS.test(parsed.nationalNumber)) {
    return null;
  }
  return REGEX.PHONE_E164.test(parsed.number) ? parsed.number : null;
}

export const rfqSubmissionSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Enter at least 2 characters')
      .max(80)
      .regex(REGEX.FULL_NAME, 'Use letters, spaces, hyphens, or apostrophes only'),
    companyName: z.string().trim().min(2, 'Enter your company or OEM name').max(120),
    workEmail: z
      .string()
      .trim()
      .toLowerCase()
      .email('Enter a valid work email address')
      .max(254)
      .refine((e) => !BLOCKED_EMAIL_DOMAINS.has(e.split('@')[1] ?? ''), 'Use a permanent business email'),
    country: rfqCountrySchema,
    phone: z.string().trim().min(7, 'Enter a valid phone number').max(22),
    engagementModel: engagementModelSchema,
    cadPlatform: cadPlatformSchema,
    serviceSlug: z.string().trim().max(80).optional(),
    turnaroundWindow: z.enum(['48_hours', '1_week', 'ongoing_retainer']).default('1_week'),
    gdntStandard: z.enum(['asme_y14_5', 'iso_gps_din', 'bs_8888', 'unsure']).default('asme_y14_5'),
    projectSummary: z
      .string()
      .trim()
      .min(10, 'Describe your assembly, deliverable, or engineering goal (min 10 chars)')
      .max(3000)
      .refine((txt) => (txt.match(REGEX.URL_DETECTOR)?.length ?? 0) < 2, 'Multiple URLs are not allowed')
      .transform((txt) => txt.replace(/<[^>]*>?/gm, '')),
    files: z.array(rfqFileSchema).max(10).default([]),
    ndaAccepted: z.literal(true, {
      errorMap: () => ({
        message: 'Mutual NDA acceptance is required before uploading or submitting CAD scope',
      }),
    }),
    gdprMarketingOptIn: z.boolean().default(false),
    // Anti-spam envelope
    company_fax_number: z.string().max(200).optional(),
    website_url: z.string().max(200).optional(),
    formIssuedAt: z.string().optional(),
    turnstileToken: z.string().optional(),
    utmSource: z.string().max(100).optional(),
    utmMedium: z.string().max(100).optional(),
    utmCampaign: z.string().max(150).optional(),
    landingPage: z.string().max(500).optional(),
  })
  .superRefine((val, ctx) => {
    if (!normalizePhoneToE164(val.phone, val.country)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['phone'],
        message: 'Enter a valid phone number (include +country code for EU)',
      });
    }
  });

export type RfqFormValues = z.input<typeof rfqSubmissionSchema>;
export type RfqSubmissionInput = z.infer<typeof rfqSubmissionSchema>;
