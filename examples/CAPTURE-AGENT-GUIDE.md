# Capture-agent guidance

**Status:** Draft — Phase 6

A capture agent records observations; it must not convert guesses, source declarations, or missing evidence into runtime facts.

## Procedure

1. **Declare the boundary.** Identify the target, build/revision where known, included and excluded components, platform, OS, runtime, browser/device, viewport, locale, configuration, and actor state. Mark unavailable context explicitly.
2. **Define scenarios before execution.** Give each scenario a stable capture-local ID, purpose, facets, subject, preconditions, initial state, trigger, ordered actions, expected outcomes and stopping criteria. Do not write expected outcomes as observed results.
3. **Execute against the running target.** Record actual start/end times, target, scenario, actual inputs/context, actions, deviations, status, collector and tool versions.
4. **Collect observations per facet.** Each observation records target, execution or runtime interval, facet, subject, time/order, method class and procedure, conditions, trigger, typed payload, evidence references, status and limitations.
5. **Retain evidence.** Prefer structured platform output plus screenshots/video where useful. Record capture tool/version, source, timestamp, media type, digest, retention and redactions. A screenshot alone does not establish hierarchy, computed values or accessibility semantics.
6. **Keep evidence classes separate.** Runtime observations require runtime evidence. Source-derived rules use source-artifact evidence and an explicit unverified verification state unless independently confirmed at runtime. Declared contracts remain separate records.
7. **Record coverage honestly.** Include dimensions attempted but not observed, unavailable, partial or not applicable. Do not silently omit failed inspection attempts.
8. **Validate.** Run JSON Schema validation, then cross-record integrity validation. Resolve broken references and schema errors without inventing data.
9. **Compare only after capture.** Align scenarios/conditions and records using evidence. Preserve raw observations; apply named, versioned normalization; classify unknown or ambiguous results conservatively.
10. **Conclude within scope.** Report exactly which scenarios, conditions, facets and dimensions were covered. Never claim universal equivalence from finite captures.

## Facet checklist

Before capturing, review **all 15 facets** below. Treat each facet as an observation perspective, not a code module. A single scenario may produce linked observations in several facets. Do not force related facts into one facet.

For every facet:
- Decide whether it is in the declared replication scope. Do not assume it is irrelevant because it is not visible in the UI.
- Define the relevant properties and scenarios from that facet's specification before execution.
- Capture runtime observations and evidence. A source declaration or inferred implementation detail is not runtime proof.
- If a facet or property is not applicable, excluded, unavailable, or not observed, record that state and its reason. Do not silently skip it.
- Use the linked facet README as the detailed inventory; the checks below are prompts, not an exhaustive substitute for that specification.

| Facet | What the agent must check |
|---|---|
| [Interface](../facets/interface/README.md) | Rendered hierarchy and order; node attributes and state; text/content; resolved styles; geometry and coordinate space; positioning, clipping, visibility and layering; accessibility tree and focus order; interaction affordances; resolved assets; routes/screens, viewport classes, responsive states, loading/empty/error/success states, and rendering evidence. |
| [Behaviour](../facets/behavior/README.md) | Triggers and preconditions; actor/context; ordered actions/events; before/after state; transitions; observable outputs; emitted events and side effects; timing, ordering, and termination. |
| [Business rules](../facets/business-rules/README.md) | Decision subjects and inputs; input provenance; conditions/criteria; rule identifiers when exposed; branches; calculations, operands, units, precision and rounding; outputs; effective periods and actor context. Keep unknown internal criteria unknown. |
| [Data](../facets/data/README.md) | Runtime structures and schemas; field paths, types and values; null versus missing; formats and units; relationships; validation constraints/results; transformations; serialization; source/target context and redaction. |
| [Persistence](../facets/persistence/README.md) | Durable stores and resources; read/write/update/delete operations; keys/selectors; before/after state; transaction boundaries; commit/rollback; consistency and visibility; ordering; durability interval; concurrency; retention and expiry. |
| [API](../facets/api/README.md) | Synchronous request/response exchanges: protocol/version, endpoint and method, target, path/query/headers/body, redacted auth context, response status/headers/body, content types, timing, correlation IDs, retries/redirects, transport errors and linked side effects. |
| [Messaging](../facets/messaging/README.md) | Asynchronous channels/topics/queues; message envelope/payload and IDs; producer/consumer; publish and acceptance; delivery attempts and ordering; acknowledgement; retry/redelivery; dead-lettering; processing outcome and broker/consumer context. |
| [Identity and authentication](../facets/identity-authentication/README.md) | Principal establishment; login/logout and challenges; credential type (never secret values); authentication mechanism/protocol; claims actually exposed; session/token lifecycle; expiry, refresh, revocation; success/failure/step-up outcomes. |
| [Authorization and permissions](../facets/authorization-permissions/README.md) | Principal and authentication context; action/resource; context attributes; roles, permissions or capabilities where evidenced; permit/deny/indeterminate decision; enforcement point; reason and response/side effect. |
| [Security controls](../facets/security-controls/README.md) | Authorized threat/test objective and scope; control under test; stimulus class; environment/configuration; observed detection/block/allow outcome; control response; audit/telemetry evidence; observed exposure/impact and safety constraints. Never capture secrets. |
| [Background processing](../facets/background-processing/README.md) | Scheduled, queued, deferred, worker and batch jobs; trigger/schedule; enqueue/acceptance; worker identity/version; lifecycle states; attempts; start/end; inputs/outputs; side effects; timeout/cancellation; retry/backoff; terminal result and initiating-operation correlation. |
| [Errors and recovery](../facets/errors-recovery/README.md) | Failure trigger and operation; exposed category/code/message; established origin; propagation boundary; timeout/retry/fallback/compensation; recovery state; terminal outcome; timing and impact. Distinguish expected validation rejection from unexpected faults. |
| [Integrations](../facets/integrations/README.md) | External providers/systems and boundaries; interaction direction and operation; protocol/request/response/message references; redacted credential context; mapping/transformation; timeout/retry/circuit-breaker behaviour; dependency outcome and correlation. Link protocol details to API or Messaging. |
| [Configuration](../facets/configuration/README.md) | Effective runtime settings, not just checked-in declarations; key, value or redacted marker, type/unit, source/origin and precedence where exposed; scope; activation time; mutability/reload behaviour; target/build/environment; linked behavioural effect. |
| [Performance and resource behaviour](../facets/performance-resource-behaviour/README.md) | Measured latency, throughput, concurrency, CPU, memory, storage, network, startup and saturation under a defined workload; metric definition/value/unit/statistic; measurement boundary and interval; sample count; warm/cold state; hardware/runtime/build; collection method, sampling overhead and uncertainty. |

### Facet boundary reminders

- Identity/authentication establishes who the principal is; authorization decides what that principal may do.
- Business rules decide domain eligibility/calculations; authorization decides access permission.
- Data describes runtime values and structures; persistence describes durable state and transaction/lifecycle.
- API describes synchronous exchanges; Messaging describes asynchronous delivery; Background Processing describes the job/worker lifecycle.
- Behaviour records the triggered transition; Errors and Recovery records the failure/recovery lifecycle and links back to the originating operation.
- Integrations records the external-system relationship; API/Messaging records the protocol exchange.
- Configuration records effective conditions; capture the resulting effect in its own facet.
- Performance records measurements of a defined operation/workload and links to the facet being measured.

The catalogue is the working 15-facet taxonomy. Not every target uses every facet, and one execution can legitimately create observations in multiple facets. Consult [the facet catalogue](../facets/README.md) and [facet boundary decision](../facets/FACET-BOUNDARIES.md). Do not treat this checklist's examples as exhaustive; enumerate every in-scope property from the detailed facet specifications and the target's observed behaviour.

## Replication-completeness requirement

Before execution, define the declared replication scope and enumerate every property/rule required to reproduce it. Use the facet specifications as inventories, but do not assume their examples are exhaustive. Include all relevant structures, rendered values, content, states, transitions, conditions, actions, data, constraints, and system dependencies.

Give each required property a stable inventory ID. After capture, assign exactly one explicit state: captured, partial, not observed, unknown, unavailable, conflicting, source-inferred, not applicable, or excluded. Captured/partial entries must link to runtime observations and retained evidence. Explain unresolved entries and exclusions.

A capture is complete only when every required property is established with adequate runtime evidence or explicitly justified as not applicable. Any required partial, not-observed, unknown, unavailable, conflicting, or source-inferred property prevents a complete result. A source-derived inference never substitutes for runtime evidence. Report completeness separately from agreement among captured properties.

## Minimum capture review

- Can every observation be traced to a target, scenario execution, method and evidence item?
- Are actual conditions materially equivalent between reference and implementation?
- Are raw values preserved alongside any normalized values?
- Are hidden/unavailable/not-observed states distinguished?
- Are source-derived rules clearly separate from runtime observations?
- Are screenshot and structured evidence linked to the same execution and time window?
- Are exclusions and limitations explicit?
- Does the inventory cover every property required by the declared replication scope?
- Does every captured property link to runtime observations and evidence?
- Are completeness and observed agreement reported separately?

This guide is procedural. It does not certify collector trustworthiness or evidence authenticity.

## Executed Phase 6 example

The Task Board conformance target in `examples/task-board/` demonstrates the initial capture workflow and explicit completeness-gap reporting:

- Capture the reference and independent baseline with the same 1280×800 viewport and scenario inputs.
- Retain interface geometry, behavior outputs, and instrumented adapter request/response events as runtime evidence.
- Keep the source-derived DELETE-call inference in the separate `sourceRules` collection with `verificationState: "unverified"`.
- Run the deliberately mutated build separately and compare its actual singular-count output against the reference.
- Validate every capture fixture with the capture schema and cross-record integrity validator; validate both comparison reports with the comparison schema.
- Keep the Task Board baseline captures marked incomplete until the missing required interface and behaviour properties are captured. Their observed matches do not establish faithful replication.

The adapter is deliberately in-memory. Mark its boundary and do not generalize these API observations to a production server or durable persistence.
