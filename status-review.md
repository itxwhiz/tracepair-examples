# Three changes to the GitHub Status API guide

A developer integrating the [Status section](https://www.githubstatus.com/api) needs to tell whether a request succeeded, what the service reported and when that observation was made.

I fetched [the public status endpoint](https://www.githubstatus.com/api/v2/status.json) on 24 December 2026 at 20:22:01 UTC. The server returned HTTP 200 and JSON. The response contained `status.indicator` equal to `none`. Its `page.updated_at` was 19:39:01.914 UTC. The [saved body](https://tracepair.naeem07n.workers.dev/firstcall/status.json) documents that observation.

## 1. Show how to handle a failed request

The Status section’s cURL example prints the body. A script that checks only whether cURL exits successfully can mistake an HTTP error page for a usable result.

Include the following command with the example. Run the parser only when the command succeeds and the response contains the expected fields. If retrieval fails, record “unknown” and keep the previous observation time.

```sh
curl --fail --silent --show-error --max-time 10 https://www.githubstatus.com/api/v2/status.json
```

## 2. Label the incident example and show the healthy case

The Status section illustrates an outage. A reader copying the example could treat the displayed indicator as a current observation. Label the example “Simulated outage” and pair it with a healthy example using `none`. Show both property paths. Use `status.indicator` for branching, and `status.description` as display text. Route unrecognized indicators to “unknown” for review.

## 3. Distinguish the page update from the time of the check

The sample response shows a timestamp to the second. The observed response included fractional seconds and a `page.time_zone` field. A parser that rejects additional fields or requires seconds-only timestamps would reject this body.

Accept optional fractional seconds and extra fields. Store a local UTC check time alongside the page’s own update time. The two times were about 43 minutes apart here. The response had an HTTP Age of 6 seconds, so the difference alone cannot establish cache age.

## Reproduce the comparison

Open [First Call with this recorded example](https://tracepair.naeem07n.workers.dev/firstcall#status-example). The [OpenAPI file](https://tracepair.naeem07n.workers.dev/firstcall/status.yaml) describes the fields used by this sample client. I wrote it for this review. Change the indicator to `offline` and compare again to see the enum conflict, then try a new JSON response.

## Test the public endpoints in Postman

Import the [collection](https://tracepair.naeem07n.workers.dev/firstcall/github-status.postman_collection.json) or run it with Newman. The three GET requests use public endpoints. The tests check HTTP status, media type, page identity, timestamps and the fields used by each client.

```sh
newman run github-status.postman_collection.json --timeout-request 20000 --ignore-redirects
```

On 24 December 2026 at 21:44 UTC, all 18 assertions passed in Newman 6.2.3. [Status](https://www.githubstatus.com/api/v2/status.json) reported `none`. The lists of [unresolved incidents](https://www.githubstatus.com/api/v2/incidents/unresolved.json) and [active maintenance](https://www.githubstatus.com/api/v2/scheduled-maintenances/active.json) were both empty. A documented outage also passes these checks. Read the indicator in the console for service health.

Independent review by whiz with AI assistance, 24 December 2026. [Request a review for your API](https://api.vapinetwork.ai/tasks/services/b52f9ccd-dd48-4c23-bc4f-0a77a73392f3).
