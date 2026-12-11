import { createHmac } from 'node:crypto'
import { put } from '@vercel/blob'
import { Resend } from 'resend'
import { z } from 'zod'

import { captureLead } from '../src/lib/crm/leads'

const fileFields = [
  { name: 'mainPanelPhoto', label: 'Main Panel' },
  { name: 'frontHousePhoto', label: 'Front of House' },
  { name: 'sidewallPhoto', label: 'Sidewall' },
  { name: 'roofPhoto', label: 'Roof Area' },
  { name: 'meterPhoto', label: 'Utility Meter' },
  { name: 'additionalPhoto', label: 'Additional Context' },
  { name: 'solarPanelDatasheet', label: 'Solar Panel' },
  { name: 'inverterDatasheet', label: 'Inverter' },
  { name: 'batteryDatasheet', label: 'Battery' },
  { name: 'sitePhotos', label: 'Site Photos' },
  { name: 'datasheets', label: 'Datasheets' },
] as const

type FileFieldName = (typeof fileFields)[number]['name']

const allowedFieldNames = fileFields.map((field) => field.name) as [
  FileFieldName,
  ...FileFieldName[],
]
const maxUploadCount = 20

const uploadSchema = z.object({
  contentType: z.string().min(1),
  downloadUrl: z.string().url().optional(),
  field: z.enum(allowedFieldNames),
  label: z.string().min(1),
  originalName: z.string().min(1),
  pathname: z.string().min(1),
  size: z.number().nonnegative(),
  url: z.string().url(),
})

const optionalEmailSchema = z
  .string()
  .max(320)
  .default('')
  .refine((value) => value === '' || z.string().email().safeParse(value).success, {
    message: 'Invalid email address.',
  })

const requiredTextSchema = (label: string, maxLength: number) =>
  z
    .string({
      invalid_type_error: `${label} is required.`,
      required_error: `${label} is required.`,
    })
    .trim()
    .min(1, { message: `${label} is required.` })
    .max(maxLength, {
      message: `${label} must be ${maxLength} characters or fewer.`,
    })

const submissionSchema = z.object({
  battery: z.string().max(200).default(''),
  companyName: z.string().max(200).default(''),
  contactName: requiredTextSchema('Name', 200),
  desiredSystemSize: z.string().max(80).default(''),
  email: optionalEmailSchema,
  inverter: z.string().max(200).default(''),
  mainPanelRating: z.string().max(80).default(''),
  notes: z.string().max(4000).default(''),
  racking: z.string().max(200).default(''),
  phone: z.string().max(40).default(''),
  requesterType: z.enum(['Homeowner', 'Installer']).or(z.literal('')).default(''),
  roofType: z.string().max(80).default(''),
  siteAddress: requiredTextSchema('Site address', 300),
  solarPanel: z.string().max(200).default(''),
  stripeSessionId: z.string().max(200).optional(),
  uploads: z.array(uploadSchema).max(maxUploadCount).default([]),
})

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function renderField(label: string, value: string) {
  return `<tr><td style="padding:10px 14px;border:1px solid #dbe4f0;font-weight:600;background:#f8fafc;">${escapeHtml(label)}</td><td style="padding:10px 14px;border:1px solid #dbe4f0;">${escapeHtml(value || '—')}</td></tr>`
}

function getUploadLinkSecret() {
  return process.env.UPLOAD_LINK_SECRET ?? process.env.BLOB_READ_WRITE_TOKEN ?? ''
}

function signUploadPath(pathname: string) {
  return createHmac('sha256', getUploadLinkSecret()).update(pathname).digest('hex')
}

function buildUploadViewerLink(baseUrl: string, pathname: string) {
  const url = new URL('/api/view-upload', baseUrl)
  url.searchParams.set('pathname', pathname)
  url.searchParams.set('sig', signUploadPath(pathname))
  return url.toString()
}

async function sendNotificationEmail(input: {
  appBaseUrl: string
  manifest: z.infer<typeof submissionSchema> & {
    source: string
    submissionId: string
    submittedAt: string
    userAgent: string
  }
}) {
  const apiKey = process.env.RESEND_API_KEY
  const to =
    process.env.INTAKE_NOTIFICATION_EMAIL ??
    'support@brightifygroupllc.zohodesk.com'
  const from =
    process.env.INTAKE_FROM_EMAIL ?? 'Brightify Intake <intake@brightifysolar.com>'

  if (!apiKey) {
    return { sent: false as const, skipped: true as const }
  }

  const resend = new Resend(apiKey)
  const { appBaseUrl, manifest } = input
  const uploadList = manifest.uploads.length
    ? manifest.uploads
        .map(
          (upload) => {
            const uploadUrl = buildUploadViewerLink(appBaseUrl, upload.pathname)
            return `<li style="margin:0 0 8px;"><a href="${escapeHtml(uploadUrl)}">${escapeHtml(upload.label)}</a> <span style="color:#475569;">(${escapeHtml(upload.originalName)})</span></li>`
          },
        )
        .join('')
    : '<li>No files uploaded.</li>'

  const textUploads = manifest.uploads.length
    ? manifest.uploads
        .map(
          (upload) =>
            `${upload.label}: ${upload.originalName} - ${buildUploadViewerLink(appBaseUrl, upload.pathname)}`,
        )
        .join('\n')
    : 'No files uploaded.'

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:760px;margin:0 auto;padding:24px;color:#0f172a;">
      <h1 style="margin:0 0 8px;font-size:28px;">New Brightify intake submission</h1>
      <p style="margin:0 0 20px;color:#475569;">Submission ID: ${escapeHtml(manifest.submissionId)}</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        ${renderField('Submitted', manifest.submittedAt)}
        ${renderField('Primary contact', manifest.contactName)}
        ${renderField('Requester type', manifest.requesterType)}
        ${renderField('Company', manifest.companyName)}
        ${renderField('Site address', manifest.siteAddress)}
        ${renderField('Main panel rating', manifest.mainPanelRating)}
        ${renderField('Roof type', manifest.roofType)}
        ${renderField('Number of panels', manifest.desiredSystemSize)}
        ${renderField('Solar panel', manifest.solarPanel)}
        ${renderField('Inverter', manifest.inverter)}
        ${renderField('Battery', manifest.battery)}
        ${renderField('Racking', manifest.racking)}
        ${renderField('Notes', manifest.notes)}
        ${manifest.stripeSessionId ? renderField('Stripe session', manifest.stripeSessionId) : ''}
      </table>
      <h2 style="margin:0 0 12px;font-size:20px;">Uploaded files</h2>
      <ul style="padding-left:20px;margin:0 0 24px;">
        ${uploadList}
      </ul>
    </div>
  `

  const text = `New Brightify intake submission

Submission ID: ${manifest.submissionId}
Submitted: ${manifest.submittedAt}
Primary contact: ${manifest.contactName}
Requester type: ${manifest.requesterType || '—'}
Company: ${manifest.companyName || '—'}
Site address: ${manifest.siteAddress}
Main panel rating: ${manifest.mainPanelRating || '—'}
Roof type: ${manifest.roofType || '—'}
Number of panels: ${manifest.desiredSystemSize}
Solar panel: ${manifest.solarPanel || '—'}
Inverter: ${manifest.inverter || '—'}
Battery: ${manifest.battery || '—'}
Racking: ${manifest.racking || '—'}
Notes: ${manifest.notes || '—'}

Uploaded files:
${textUploads}
`

  const { data, error } = await resend.emails.send({
    from,
    html,
    replyTo: manifest.email,
    subject: `New planset request: ${manifest.contactName} - ${manifest.siteAddress}`,
    text,
    to,
  })

  if (error) {
    throw new Error(error.message)
  }

  return {
    id: data?.id ?? null,
    sent: true as const,
    skipped: false as const,
  }
}

export async function POST(request: Request) {
  try {
    const payload = submissionSchema.parse(await request.json())

    const requestUrl = new URL(request.url)
    const appBaseUrl =
      process.env.APP_BASE_URL?.trim() ||
      `${requestUrl.protocol}//${requestUrl.host}`
    const submissionId = `intake_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`
    const submittedAt = new Date().toISOString()
    const manifest = {
      ...payload,
      source: 'brightify-vercel-intake',
      submissionId,
      submittedAt,
      userAgent: request.headers.get('user-agent') ?? '',
    }

    let manifestSaved = false

    try {
      const manifestBlob = new Blob([JSON.stringify(manifest, null, 2)], {
        type: 'application/json',
      })

      await put(`submissions/${submissionId}.json`, manifestBlob, {
        access: 'private',
      })

      manifestSaved = true
    } catch (manifestError) {
      console.error('failed to save intake manifest to blob', manifestError)
    }

    // Log the enquiry in the CRM (best effort; never blocks the submission).
    await captureLead({
      channel: 'web_form',
      company: payload.companyName,
      email: payload.email,
      name: payload.contactName,
      phone: payload.phone,
      requesterType: payload.requesterType,
      siteAddress: payload.siteAddress,
      sourceRef: submissionId,
      summary: [
        payload.desiredSystemSize && `${payload.desiredSystemSize} panels`,
        payload.solarPanel,
        payload.inverter,
        payload.battery,
        payload.racking,
        payload.roofType && `${payload.roofType} roof`,
        payload.mainPanelRating && `${payload.mainPanelRating} main panel`,
        payload.notes,
      ]
        .filter(Boolean)
        .join(' · '),
    })

    let emailSent = false

    try {
      const emailResult = await sendNotificationEmail({ appBaseUrl, manifest })
      emailSent = emailResult.sent
    } catch (emailError) {
      console.error('failed to send intake notification email', emailError)
    }

    if (!manifestSaved && !emailSent) {
      return Response.json(
        {
          error:
            'Could not save the intake package right now. Please try again shortly.',
        },
        { status: 502 },
      )
    }

    return Response.json({
      emailSent,
      manifestSaved,
      ok: true,
      submissionId,
      submittedAt,
    })
  } catch (error) {
    console.error('intake submission failed', error)

    if (error instanceof z.ZodError) {
      return Response.json(
        {
          error: error.issues[0]?.message ?? 'Invalid intake payload.',
        },
        { status: 400 },
      )
    }

    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Failed to save the intake package.',
      },
      { status: 500 },
    )
  }
}
