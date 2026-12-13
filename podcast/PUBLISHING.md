# Private audio publishing

The approved connection is an owner-private hosted relay to a PIN-protected listener.
It keeps publishing authorization server-side. A fresh cloud runtime obtained native
service access and replayed a completed test successfully without laptop credentials
on 18 October 2026. This verifies the connection, not the entire scheduled news,
narration and delivery workflow.

Origins, Site identifiers, credentials, actual episode IDs, private transcripts and
receipts belong in the approved private runtime/ledger, never this public repository.
The existing upstream Claude/Gmail workflow is unchanged.

## Daily sequence

1. Load current instructions, feedback and the private delivery/event ledger. Record
   the source revision and a bounded intake cutoff. Start at 07:00 Asia/Singapore;
   07:30 is a delivery target, not a guaranteed SLA.
2. Research, verify and deduplicate the report; render the approved narration.
   Measure actual MP3 duration, decode the full file, check clipping/loudness and
   chapter positions, and compute its byte size and SHA-256.
3. Obtain fresh supported native service access for the existing owner-private Site.
   Do not use local Cloudflare OAuth, the deployment token or the listening PIN.
   Native service access is not a signed-in visitor identity; preserve the Site's
   owner-only dispatch boundary.
4. Call the non-publishing credential check. Then send the approved MP3 through
   the relay and persist the exact request metadata plus returned receipt privately.
5. Verify edition, size, SHA-256 and seven-day expiry. A completed exact replay can
   verify the durable receipt without another episode. Playback readback is a
   separate authenticated listener check. Only then mark the corresponding delivery
   stage complete; record unavailable checks honestly.

## Preventing another stale edition

Treat the audio upload, written player archive, upstream GitHub Pages archive and
chat delivery as separate checks. Report an edition as published only where it
was actually verified. For timing, use the currently saved schedule and cutoff;
editing this repository does not change the scheduled job.

- **Private audio:** From the scheduled cloud runtime, get fresh native service
  access with the ordinary Sites `get_site(project_id)` call for the approved
  owner-private relay. Do **not** request `include_mcp_connection`: this relay
  is an HTTPS service, not an MCP server. Confirm the expected origin and
  owner-only audience, then use the non-publishing probe below early in the
  run. A user Cloudflare login or connector reconnect is not part of daily
  publishing. Keep the bearer value in memory or hidden standard input only;
  never put it in files, logs, prompts, URLs or repository state.
- **Audio completion:** Preserve the exact released MP3, date, title and chapter
  metadata. Verify the receipt against size, SHA-256 and the daily retention
  rule. An exact completed replay verifies the same receipt without a duplicate;
  it does not replace authenticated playback verification. Do not bypass a
  reservation after an ambiguous upload. If publishing is blocked, deliver
  privately in chat and report the actual failing step.
- **Written player archive:** Verify the same-date public upstream HTML and the
  matching main-branch Worker regression **and production deploy**. A GitHub
  Pages success alone does not refresh the player. The worker build regenerates
  the canonical Reader from the latest public archive dates; Previous uses the
  verified companion when present and otherwise offers Original HTML, sorted
  by Singapore edition date. Use an exact-date reader check after rollout if
  available. Never publish private HTML, personalisation or audio for this check.
- **If a rollout stops:** Inspect the latest matched GitHub Actions run before
  retrying Cloudflare sign-in. A failed regression step means the Worker may
  still be serving the previous successful build. Fix dependency findings by
  updating the affected package and lockfile, with the audit, browser and runtime
  gates intact. Verify the subsequent deployment rather than assuming a green
  source commit is live. Do not drop checks, broaden permissions or change the
  prior working audience to make a deployment pass.

The 13 December 2026 recovery verified all seven approved daily audio transfers
for 7–13 December, plus an exact repeat receipt for the latest edition. A
separate [verified Worker deployment](https://github.com/pbhat89/the-brief/actions/runs/49054448426)
restored the written archive after a dependency audit failure. No change was
made to the listener PIN, publisher secrets, seven-day audio retention, or
upstream news schedule. Physical-device playback was not independently tested.

## Non-publishing preflight

`POST /api/operations/relay/check` on the configured private Site:

- Native service authorization: `OAI-Sites-Authorization: Bearer <native service access>`.
- `Origin`: the exact Site origin.
- `X-Brief-Relay: 1`.
- Empty request body.

The server sends an empty, deliberately invalid MIME request to its fixed listener.
The listener checks publishing authorization before rejecting that MIME type, so
only the exact expected rejection establishes authentication. No audio, episode or
receipt is created. The Site returns sanitized results, never the upstream body:

| Result | Meaning |
|---|---|
| 200, `authenticated:true, probeOnly:true` | Credential match |
| 401 | Native access denied, or publishing credential rejected; inspect the sanitized code |
| 403 | Origin/custom-header checks failed |
| 503 | Missing server setup or unavailable downstream configuration |
| 502 | Network failure or an unexpected downstream result |

Secret/config changes take effect after a saved Site version is deployed. A
successful check does not activate forwarding or certify the daily render.

## Real MP3 upload

`POST /api/operations/relay` on the same private Site. Use raw MP3 bytes, not
multipart, JSON or a private download URL. Never put credentials in a query string.

| Header | Contract |
|---|---|
| `OAI-Sites-Authorization` | Fresh native Site service access, as above |
| `Origin` | Exact Site origin |
| `X-Brief-Relay` | Exact value `1` |
| `Content-Type` | Exact value `audio/mpeg` |
| `Content-Length` | Exact byte count; 8 through 8,388,608 bytes (8 MiB) |
| `X-Brief-Edition` | Required real calendar date `YYYY-MM-DD`; use the intended Singapore edition |
| `X-Episode-Title` | Optional editorial title, at most 120 characters and no control characters; defaults to edition |
| `X-Episode-Chapters` | Optional JSON array, at most 30 `{title,start}` objects; defaults to `[]` |

Each chapter title is at most 80 characters; `start` is a finite, nonnegative
number of seconds from the beginning. Check starts against measured duration.
Use ASCII-safe HTTP header values; JSON chapter labels can use Unicode escapes.
Do not append voice, build or duration diagnostics to the editorial title.

For personal podcasts only, optional `X-Episode-Duration` supplies measured audio
seconds (finite, greater than zero and at most 86400). The player also reads actual
duration from audio. Daily relay requests omit this header to preserve legacy
retry fingerprints. Keep rendered duration in the private operational ledger. Upload time is generated by
the listener in UTC epoch seconds, independently of the supplied edition date.
The downstream sorts chapter positions. Retrying must preserve the original bytes,
title and chapter JSON structure/order; changed metadata is a conflict.

The relay enforces MP3 frame sanity and bounded reads, not full decoding or content
quality. Its upstream request has a 20-second timeout, a fixed HTTPS target and no
redirect following. It never forwards caller cookies, caller authorization or a
request-supplied destination. Reduce bitrate if the complete episode exceeds 8 MiB;
do not truncate it or silently opt into paid infrastructure.

## Receipt, readback and retry behavior

A new confirmed upload returns HTTP 201:

```json
{
  "receipt": {
    "id": "<episode UUID>",
    "created": 0,
    "expires": 604800,
    "size": 0,
    "edition": "YYYY-MM-DD",
    "sha256": "<audio SHA-256>"
  },
  "reused": false
}
```

The numbers above illustrate types only. Actual `created`/`expires` are UTC epoch
seconds, `expires-created` must be 604800, and `size` must equal the uploaded bytes.
The relay computes the audio hash and checks the downstream receipt before saving it.

There is **no separate GET receipt route**. Resend an exact completed request to
receive HTTP 200 with the same receipt and `reused:true`, without another upload.
The durable key is edition plus audio hash; the editorial fingerprint also covers
title and chapters. This protects transport retries, not semantic news dedup across
editions. Use the private event/delivery ledger for that editorial work.

| Result | Action |
|---|---|
| 201 | Persist and verify the new receipt |
| 200 + `reused:true` | Existing completed delivery; verify same ID/hash/expiry |
| 400 / 413 / 415 | Correct invalid metadata, size or MP3 before a new attempt |
| 401 / 403 / 503 | Stop and diagnose access or configuration; do not widen permissions |
| 409 | Conflict, in-flight or uncertain prior send: reconcile existing state |
| 502 / client timeout | Delivery may be uncertain: do not bypass the reservation or upload directly |

An interrupted request may leave a `sending` reservation. Ambiguous upstream sends
become `uncertain`. Neither state is automatically resent: the listener itself
creates a fresh UUID on every direct upload. An operator must reconcile downstream
metadata/audio and the receipt state before recovery. Never delete a reservation
just to force another send.

Listener `GET /api/episodes/{id}` returns private metadata and
`GET|HEAD /api/media/{id}` serves private audio, including supported byte ranges,
only with a valid listening session. The publishing credential grants no read
access. Receipt replay proves durable publication state; independent authenticated
audio hashing/playback remains a separate verification step.

## Retention, defaults and remaining limits

New Cloudflare audio and the disposable active-list index have native seven-day
storage expiry. Private metadata is retained; authenticated reads enforce expiry.
Downloaded copies cannot be revoked. The original owner-private fallback's storage
cleanup is not established by Cloudflare expiry configuration.

The listener selects the newest active daily recording by upload time; personal
podcasts have a separate collection and never replace the daily selection. A later connection
test can displace the day's real recording. Keep test fixtures labelled and out of
the normal active listing once verification is complete. A reversible operator
action can preserve a private restore copy, then exclude only the disposable test
index entry; retain the audio and metadata, and never rewrite publication time to
make a test look older. There is currently no public test-exclusion API.

The connection test was small. It does not certify a production-sized relay
transfer, physical-device playback, elapsed seven-day production expiry or the first
complete scheduled run. Free quotas, CPU/memory, platform availability, source access
and synthesis availability remain limits. The repo contains no autonomous research
or speech engine, and editing these instructions does not reconfigure a scheduler.


## Personal Podcasts extension

Topic research uses the same private relay and listener, with three additional
headers. No new credentials, audience, paid service or scheduler is introduced.

- `X-Episode-Collection: personal`; omitted or `daily` preserves the daily path.
- Required `X-Brief-Podcast-ID`: a stable lowercase slug matching
  `^[a-z0-9][a-z0-9-]{0,79}$`. Choose a new ID for each deliberate new recording;
  reuse it for transport retries. The relay forwards it as `X-Episode-Key`.
- Optional `X-Episode-Duration`: measured seconds, as described above.

The personal receipt key is `personal:<podcastId>`, independent of calendar date
and audio hash. Its fingerprint covers collection, ID, edition, audio hash, title,
chapters and optional numeric duration. Exact retries return the original receipt;
any changed field for that ID conflicts. Multiple topics on one day use distinct
IDs. Existing daily keys and fingerprints remain unchanged. The relay requires the
listener's `collection`, `episodeKey` and supplied `duration` to match, preventing an
older listener silently treating a personal podcast as a daily edition.

Personal receipts retain those fields alongside the existing receipt fields.
They prove historical publication, not that audio remains available. Deleting or
expiring audio never clears its completed relay reservation; replay must not
recreate the recording. A deliberate new edition needs a new ID and authorization.

Both collections retain the existing 604800-second audio expiry. The listener uses
`active:` for daily audio and `active-personal:` for personal audio; legacy records
without collection metadata remain daily. Authenticated `GET /api/episodes` keeps
the daily default. `?collection=personal` or `?collection=all` explicitly selects
other views. Titles, chapters, topic IDs and media remain private, outside Git.

## Listener-controlled deletion and storage estimate

Personal Podcast cards offer Delete. A final browser confirmation explains that
hosted audio is permanently removed for everyone sharing the PIN, while original
chat attachments and downloaded copies are unaffected. Any valid shared-PIN
session can delete personal audio; this is not an owner-only role. No existing
recording is automatically deleted by adding the feature.

`DELETE /api/episodes/{id}` requires the listening session, exact same-origin
Origin, session `X-CSRF-Token` and `X-Brief-Delete: {id}` confirmation header. It is
limited to personal records. The listener first retains a private metadata
tombstone, then awaits deletion of the audio and personal active-index keys.
Repeated requests are safe; interrupted cleanup remains non-playable and can be
retried. Lists consult canonical metadata so a stale index cannot bypass a seen
tombstone. KV propagation and already-served media mean deletion cannot revoke all
cached/downloaded copies immediately. See [Cloudflare deletion semantics](https://developers.cloudflare.com/kv/api/delete-key-value-pairs/).

Authenticated `GET /api/storage` sums live listed audio sizes in both collections,
up to 100 keys per collection, and flags incomplete listings. The UI labels this as
an active-audio estimate: it excludes retained metadata, unlisted/orphaned files,
pending expiry and unrelated account storage. A warning appears at 80% of the
1 GB free storage allowance. This does not measure account-wide remaining quota.
Read, write, list, delete and compute/request limits still apply; freeing bytes
does not reset those counters. No paid upgrade or billing change is performed.
See [current KV limits](https://developers.cloudflare.com/kv/platform/limits/).

## Personal podcast retention correction — 27 October 2026

Seven-day retention applies only to daily news briefs. New personal upload receipts require `expires: null` and `retention: "manual"`; the private relay validates this separate contract. Existing personal recordings with surviving bytes are migrated without native expiry. Confirmed manual Delete remains permanent and retains a tombstone. Historical completed relay retries return their original receipt unchanged; that receipt is historical evidence, not proof of current media availability. Do not regenerate or reupload a deleted/expired recording solely to bypass an idempotency conflict.

### Article source metadata

Every article-derived personal episode should retain its canonical article URL
as private `sourceUrl` metadata. Pass `X-Episode-Source-URL` on Worker uploads
through the authorized private relay. The selected play page places the original
article link below its chapters. A verified existing episode may be backfilled
without another upload using the existing protected storage-management tools, as
documented in [the player contract](cloudflare/README.md#original-article-links).
The relay must explicitly support forwarding; a Worker deployment alone is not
proof of live source publication. Verify source identity, stored metadata, the
rendered link and logged-out denial. Never commit the user's personal source list.
