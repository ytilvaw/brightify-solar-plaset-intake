import { neon } from '@neondatabase/serverless'

let client: ReturnType<typeof neon> | null = null
let schemaReady: Promise<void> | null = null

export function crmConfigured() {
  return Boolean(process.env.DATABASE_URL)
}

export function getSql() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not configured.')
  client ??= neon(url)
  return client
}

// Idempotent bootstrap so a fresh Neon database works with no manual migration step.
export function ensureSchema() {
  schemaReady ??= (async () => {
    const sql = getSql()
    await sql`
      CREATE TABLE IF NOT EXISTS leads (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        name text NOT NULL DEFAULT '',
        company text NOT NULL DEFAULT '',
        phone text NOT NULL DEFAULT '',
        phone_norm text NOT NULL DEFAULT '',
        email text NOT NULL DEFAULT '',
        email_lower text NOT NULL DEFAULT '',
        channel text NOT NULL DEFAULT 'other',
        requester_type text NOT NULL DEFAULT '',
        site_address text NOT NULL DEFAULT '',
        summary text NOT NULL DEFAULT '',
        status text NOT NULL DEFAULT 'new',
        outcome text,
        lost_reason text NOT NULL DEFAULT '',
        value_estimate numeric,
        source_ref text NOT NULL DEFAULT '',
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      )`
    await sql`CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status)`
    await sql`CREATE INDEX IF NOT EXISTS leads_phone_idx ON leads (phone_norm) WHERE phone_norm <> ''`
    await sql`CREATE INDEX IF NOT EXISTS leads_email_idx ON leads (email_lower) WHERE email_lower <> ''`
    await sql`CREATE UNIQUE INDEX IF NOT EXISTS leads_source_ref_idx ON leads (source_ref) WHERE source_ref <> ''`
    await sql`
      CREATE TABLE IF NOT EXISTS activities (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
        type text NOT NULL,
        body text NOT NULL DEFAULT '',
        meta jsonb NOT NULL DEFAULT '{}'::jsonb,
        created_at timestamptz NOT NULL DEFAULT now()
      )`
    await sql`CREATE INDEX IF NOT EXISTS activities_lead_idx ON activities (lead_id, created_at DESC)`
    await sql`
      CREATE TABLE IF NOT EXISTS followups (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
        due_at timestamptz NOT NULL,
        channel text NOT NULL DEFAULT 'email',
        note text NOT NULL DEFAULT '',
        status text NOT NULL DEFAULT 'open',
        done_at timestamptz,
        created_at timestamptz NOT NULL DEFAULT now()
      )`
    await sql`CREATE INDEX IF NOT EXISTS followups_due_idx ON followups (status, due_at)`
  })().catch((error) => {
    schemaReady = null
    throw error
  })
  return schemaReady
}
