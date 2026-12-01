# Database migrations

Check the target project's applied migration history before running any migration. Some missing versions may predate versions already applied. Reconcile those versions without renaming or replaying applied files.

## New development database

1. Start with a fresh Supabase project that has managed Auth and Storage.
2. Apply the five August and September 2026 migrations in filename order.
3. Run `supabase/bootstrap/legacy_prerequisites.sql` to create the historical prerequisites.
4. Apply the remaining migrations in filename order.
5. Configure storage, administrator membership, and environment variables for the development deployment.

## Upgrading a legacy newsletter deployment

If the live newsletter still uses direct anonymous inserts, apply `20261008142013_newsletter_independent_limiter.sql` first. Configure the service-role key and a separate `NEWSLETTER_RATE_LIMIT_SECRET` of at least 32 random characters, then run `node scripts/release-preflight.mjs` with the target environment loaded.

Deploy the RPC-based newsletter handler and verify new and duplicate sign-ups before applying a migration that revokes anonymous subscriber inserts. On older installations, the pending dependencies before that revocation are `20261008000000` and `20261008012326`. The revocation is in `20261008105340`. Apply pending `20261008141957` and `20261008194500` in that order after verifying newsletter and admin access. Verify sign-up and subscriber management again afterward. Once anonymous inserts are revoked, any rollback must retain the RPC-based newsletter handler.
