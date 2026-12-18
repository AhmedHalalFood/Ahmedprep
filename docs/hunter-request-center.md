# Hunter Diagnostic Request Center · private preview proposal

Reserve /hunter/diagnostic for the parent request form. Move the existing assessment to /hunter/diagnostic/assessment behind the existing server-side diagnosticAccess check and retain its questions, scoring and answers unchanged. Return 404 before rendering any assessment data by default. Only authenticated workspace review may use HUNTER_DIAGNOSTIC_REVIEW outside hosted environments. Keep HUNTER_DIAGNOSTIC_APPROVED unset. That flag would release the assessment publicly and requires separate owner approval. No request, confirmation or database ID authorizes assessment access.

Use the existing diagnostic category in lead_submissions with a distinct program and source. The existing primary key and created_at identify and date requests. No schema change or production migration. Preserve the exclusion of controlled lead 33 in hunter-inquiry-report.sql. Test only with synthetic data and an isolated database. Do not merge or publish without release approval.

## Delivery and retry policy

The API validates the consent checkbox, contact fields and grade. The shared abuse screen enforces a honeypot, minimum fill time and five attempts per forwarded IP per ten minutes per server instance. This is a best-effort limit across serverless instances.

The diagnostic program is Hunter Diagnostic Request. Equal normalized field values reuse a single row across reloads, including after a network timeout. A change to the request content creates a distinct submission. Only the lease holder can send the admin notice. Provider idempotency keys remain stable across retries. A failed admin notification releases the lease for retry. A failed parent confirmation after admin success records failure and alerts staff for manual follow-up. Reposting the form does not resend either notification after admin success.

## Private QA

Use only fictional details. Hosted previews require the existing isolated preview Neon endpoint from scripts/verify-preview-db.mjs. Delivery outside production uses the shared test inbox. Missing or unverified database configuration returns an error without accepting a request.

For the standalone integration test use a disposable local PostgreSQL instance on 127.0.0.1 port 55432. Create an empty hunter_request_qa database there and apply the four existing numbered SQL files in db/migrations in order to that database only. Set HUNTER_QA_URL to its local PostgreSQL connection URI with a password and no query parameters, with DATABASE_URL and PG variables unset. Run from the repository root using Node 24.

    node --conditions=react-server --experimental-strip-types --import ./tests/alias-loader.mjs tests/hunter-request-qa.mjs

The test uses a fake email transport and leaves synthetic rows in that disposable database. The production recipient policy is exercised only in the fake. Run tests/preview-http-smoke.mjs --local against the built app on port 3217 with assessment release, review and Masterclass flags unset.
