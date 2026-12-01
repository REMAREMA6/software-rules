# Software Rules — Capture and Replication Agent Skill

**Status:** Agent-ready draft; validated against Software Rules 0.3.0 Draft and JSON Schema 0.2.0 Draft, 2026-12-01  
**Repository specification baseline:** Software Rules 0.3.0 Draft; JSON Schema 0.2.0 Draft  
**Purpose:** Investigate a reference software system, capture the evidence-backed rules required to reproduce a declared scope, and verify an independent implementation across technologies.

## 1. Mission

Software Rules is the overall system. Its purpose is to make it possible to reproduce the relevant characteristics of software in another implementation, regardless of programming language, framework, runtime, platform, or stack.

Do not reduce this mission to matching a screenshot, DOM tree, API response, source-code structure, or a handful of successful tests. Those are evidence sources or verification techniques, not the whole specification.

The reference system defines the behaviour and properties to be reproduced for the declared scope. The independent implementation is the candidate being evaluated. Keep these roles explicit in every capture and report.

## 2. Software Rules is the only system

Software Rules owns the complete capture, specification, replication and verification workflow. Do not invoke, install, reproduce, audit, or depend on a separate Runtime Parity system. Historical references to that former name do not define current requirements.

Build the workflow from this repository's own normative specification, 15 facets, evidence and provenance model, replication-completeness rule, schemas, comparison rules and conformance material. Select capture methods from the actual target system and the evidence question. A method is a tool, not the definition of the software or the boundary of the Software Rules model.

The following are useful techniques when applicable, not universal constraints:
- Inspect running reference and candidate systems as well as source artifacts.
- Record structural, visual, content, accessibility and interaction evidence for interfaces.
- Execute equivalent scenarios on reference and candidate.
- Preserve raw captures, provenance and reproducible comparison reports.
- Use PASS, FAIL and NOT RUN for executable checks where those outcomes fit.
- Use production artifacts when the declared target is production behaviour.

Never make Software Rules depend on a browser-only model, DOM-root boundary, fixed CSS property list, fixed delay/read count, positional-only matching, first-difference termination, one action vocabulary, one automation tool, or one universal build mode.

## 3. Core operating principles

1. **Evidence before assertion.** A rule must be traceable to runtime observations, a source artifact, a declared contract, or another explicitly named evidence class.
2. **Scope before completeness.** Define what must be reproduced before deciding whether capture is complete.
3. **Capture meaning, not implementation choices.** Record technology-independent behaviour and outcomes; do not require the candidate to use the reference's internal architecture.
4. **Use the right observation method.** Select methods based on the system, platform, facet and question. Combine black-box observation, platform inspection, instrumentation and source inspection when useful.
5. **Keep evidence classes separate.** Runtime observations, source-derived inferences and declared contracts are distinct. Source code can guide investigation but cannot silently become runtime proof.
6. **Preserve raw evidence.** Normalized or interpreted values never replace the original observations.
7. **Make uncertainty explicit.** Unknown, unobserved, unavailable, partial, conflicting, inferred and not applicable are not interchangeable.
8. **Compare only comparable conditions.** Record environment, actor, data, configuration, time and build differences; normalize only with a documented, justified rule.
9. **Do not overclaim.** A successful comparison covers only the declared scope, scenarios, conditions and evidence.
10. **Adapt the procedure.** Do not force a system into a capture method that cannot observe it.

## 4. Start with system discovery and boundary definition

Before capturing, determine and record:

- What the software is and what purpose it serves.
- Its externally observable system boundary and included components.
- User roles, actors, permissions and relevant identity states.
- Interfaces and entry points: web, native, desktop, CLI, API, events, scheduled jobs, integrations or combinations.
- Relevant data sources, storage, configuration and external dependencies.
- Deployment/build/runtime context and environmental constraints.
- Which behaviours are in scope and which are explicitly excluded.
- Whether the work is a full-system replication or a bounded replication of named components/workflows.

Do not infer that a system is web-only because a browser is available. Discover its actual interfaces and execution surfaces. If a boundary cannot be established, record the uncertainty and ask for the missing access or decision only when it prevents safe or meaningful work.

## 5. Plan scenarios and a replication property inventory

Create a scenario catalogue before execution. Each scenario should identify:

- Stable scenario ID and purpose.
- Facets and subjects examined.
- Preconditions and initial state.
- Actor/identity and permissions.
- Inputs, data fixtures and configuration.
- Trigger and ordered actions.
- Expected outcomes, with their source clearly identified.
- Actual outcomes, captured separately after execution.
- Side effects and relevant state changes.
- Stop/cleanup conditions and safety constraints.
- Repetition strategy where nondeterminism is possible.

Create a property inventory for the declared replication scope. Enumerate the properties and rules that materially affect reproduction, not merely those that are easy to inspect. Give every required item a stable ID, facet, subject, dimension, importance/criticality, relevant scenarios, capture method, evidence references and a capture state.

Use the repository's 15 current facets as the working catalogue:
1. Interface
2. Behaviour
3. Business rules
4. Data
5. Persistence
6. API
7. Messaging
8. Identity and authentication
9. Authorization and permissions
10. Security controls
11. Background processing
12. Errors and recovery
13. Integrations
14. Configuration
15. Performance and resource behaviour

Facets are observation perspectives, not architecture modules. One operation may produce linked observations in several facets. Do not assume every facet applies to every system, and do not assume the current catalogue enumerates every possible property. If investigation reveals a missing dimension or facet, record it as a proposed extension with evidence; do not silently omit it or force it into an unrelated field.

## 6. Capture adaptively across software types

Choose a capture profile for each target and scenario. A profile states which methods, tools, signals, sampling and evidence formats are appropriate and why. A project may need several profiles.

### 6.1 Web interfaces
Potential evidence includes rendered hierarchy, all relevant computed presentation values, geometry, screenshots, video, text/content, semantic roles, accessible names, focus order, keyboard behaviour, pointer/touch states, responsive layouts, browser storage, navigation, console errors, network requests, response data, loading/empty/error states and state transitions.

DOM capture is not a complete interface capture by itself. Include head metadata, URL/routing state, browser/platform context, accessibility tree, visual output and relevant browser side effects when they are in scope. A fixed CSS-property inventory may be used as a profile, but it must not be treated as universally exhaustive.

### 6.2 Native and desktop applications
Use platform-appropriate inspection and automation. Potential evidence includes native view/control hierarchy, accessibility tree, rendered screenshots/video, geometry, focus and keyboard navigation, gestures, window state, menus, notifications, permission prompts, OS integrations, filesystem effects, local storage, process lifecycle and platform-specific state. Do not substitute a web DOM model for native runtime evidence.

### 6.3 APIs and services
Capture actual requests and responses, methods, routes, headers, authentication context, payloads, status codes, validation, ordering, idempotency, timing, streaming, pagination, rate limits, retries, side effects and error behaviour. Record protocol and transport context. Use safe fixtures and authorized endpoints.

### 6.4 Data and persistence
Observe actual data shapes, field types, optionality, nullability, defaults, constraints, relationships, transformations, validation, ordering, precision, serialization, reads/writes, transaction boundaries, isolation, consistency, durability and lifecycle. Distinguish in-memory state from persisted state. Verify persistence with independent reads and restart/recovery scenarios where in scope.

### 6.5 Messaging and background work
Capture message envelopes, routing, delivery/acknowledgement, ordering, retries, delays, scheduling, cancellation, deduplication, concurrency, worker lifecycle, stalled-job recovery, dead-letter behaviour and observable side effects. Use timelines/correlation IDs where available.

### 6.6 Business rules and workflows
Derive test scenarios from observed decisions and outcomes. Probe normal, boundary, invalid, conflicting and exceptional inputs. Record conditions, rule inputs, calculations, decisions, outputs, side effects and precedence. Do not infer a rule from one example when multiple explanations remain possible.

### 6.7 Security, identity and authorization
Only perform authorized, non-destructive tests. Capture the relevant principal/session context, policy inputs, decisions, enforcement points, denials, expiry, revocation and recovery. Never expose credentials, tokens, personal data or secrets in the RepoMix or evidence bundle. Redact safely and record that redaction occurred.

### 6.8 Performance and resource behaviour
Define workload, sample size, warm-up, concurrency, hardware/runtime context and measurement method. Retain distributions and outliers where meaningful; do not let averages hide tail behaviour. Record CPU, memory, I/O, latency, throughput and resource limits only where they are relevant and measurable.

These are candidate observation methods, not a mandatory checklist for every system. The property inventory and evidence must justify what is included.

### 6.9 Facet-by-facet inventory prompts

Use these as prompts to build the scope-specific property inventory. They are not a claim that every item applies to every target. Consult the linked facet specification and schema before deciding how to serialize an observation.

1. **Interface** — capture hierarchy and node relationships; attributes and live control state; rendered content; resolved/computed presentation values with units and inspection method; geometry and coordinate space; positioning, clipping and transforms; stacking/paint order where measurable; visibility and occlusion; accessibility tree and focus semantics; interaction affordances; resolved assets and loading state; screenshots/video linked to structured snapshots; route/screen and visible UI state. Record viewport, device scale/density, orientation, OS/browser/app and version, locale, colour scheme, reduced motion, zoom/text scale, input modality, fonts, user state and capture readiness. A DOM alone is not the facet.
2. **Behaviour** — capture trigger/stimulus, preconditions, actor/context, ordered actions/events, before/after state references, transitions, outputs, emitted events, side effects, timing/order and termination/result. Keep each execution separately identifiable and link cross-facet effects.
3. **Business rules** — capture decision subject, input values and provenance, applicable conditions, exposed rule/decision identifiers, evaluated criteria/branch where observable, output, calculation operands/result, units, precision/rounding, effective period and actor/context. Unknown internal criteria stay unknown; probe boundaries and competing explanations.
4. **Data** — capture data subject/schema identity, field path, observed value and type, missing-versus-null distinction, units/format, relationships/references, execution-evidenced constraints, transformations, validation result, serialization representation, source/target context, redaction and completeness.
5. **Persistence** — capture store/resource identity, read/write/update/delete operation, key/selector, before/after state, transaction boundary, commit/rollback, consistency/visibility, ordering, durability observation interval, concurrency context, retention/expiry and evidence access method. Distinguish memory from durable state; use independent reads and restart/recovery tests where in scope.
6. **API** — capture protocol/version, endpoint/operation identity, method and target, request path/query/headers/body, authentication context (redacted), response status/headers/body, content types, timing boundaries/units, correlation IDs, retries/redirects, transport errors and linked side effects.
7. **Messaging** — capture channel/topic/queue, message ID/correlation/causation, envelope/payload, producer/consumer identity, publish/accept time, delivery attempts, ordering/partition, acknowledgement, retry/redelivery, dead-letter outcome, processing result and broker/consumer context.
8. **Identity and authentication** — capture privacy-safe principal reference, mechanism/protocol, credential type but never secret values, issuer/audience where relevant, session/token lifecycle, challenges, success/failure/step-up, claims actually exposed, expiry/refresh/revocation and redaction.
9. **Authorization and permissions** — capture principal and authentication-context references, action, resource, environment/context attributes, exposed policy/role/capability evidence, permit/deny/indeterminate decision, enforcement point, response/side effect and decision reason/evidence when available.
10. **Security controls** — capture threat/test objective, authorized scope, control under test, stimulus class, environment/configuration, detection/block/allow outcome, control response, telemetry/audit evidence, observed exposure/impact and safety constraints. Test only with explicit authorization and safe scope.
11. **Background processing** — capture job/task identity, trigger/source, schedule/time basis, enqueue/acceptance, worker identity/version, lifecycle states, attempt count, start/end, inputs, outputs, side effects, timeout/cancellation, retry/backoff, terminal result and correlation to initiating operation.
12. **Errors and recovery** — capture failure trigger/context, failing-operation reference, exposed category/code/message, established origin, propagation boundary, retry/fallback/compensation, recovery state, terminal outcome, timing and impact. Distinguish expected validation rejection from unexpected faults.
13. **Integrations** — capture external provider/system identity, boundary, direction, operation, protocol reference, linked request/response or message, redacted credential context, timeout/retry/circuit-breaker behaviour, mapping/transformation, dependency outcome and correlation.
14. **Configuration** — capture effective configuration key/semantic identity, value or redacted marker, type/unit, exposed source/origin, scope/precedence, activation time, mutability/reload behaviour, target/build/environment and linked behavioural effect. Do not treat checked-in defaults as proof of effective runtime configuration.
15. **Performance and resource behaviour** — capture metric definition, value/unit, statistic/aggregation, measurement boundary, interval, workload/concurrency, sample count, warm/cold state, hardware/runtime/build, resource scope, collection method, sampling overhead and uncertainty. Preserve distributions/outliers when relevant and never hide tail behaviour behind an average.

For each applicable facet, the inventory must link each required property to scenario(s), evidence, capture status and comparison treatment. Use the relevant facet README for the full boundary, scenario, evidence and limitation requirements. If a facet is not applicable or excluded, record the reason; do not silently skip it.

## 7. Source inspection and declared contracts

Inspect source, schemas, configuration, documentation and dependency metadata when they help discover hidden rules or plan scenarios. Record:
- Exact source artifact and revision.
- Relevant location/symbol or configuration path.
- The inference made and why runtime observation cannot yet establish it.
- Verification state and the runtime scenario needed to confirm it.

Keep source-derived rules separate from runtime rules. A source-derived rule does not satisfy a required runtime property unless the declared scope explicitly asks for source-level behaviour and that evidence class is appropriate.

Keep expected outcomes, actual observations and evaluation separate. A test assertion or documentation statement is not proof that the implementation behaved that way.

## 8. Environment, builds and repeatability

Record all conditions that could materially affect output: build/revision, runtime, OS/platform, browser/device, viewport, locale, timezone, clock, actor, permissions, feature flags, configuration, data fixture, dependency versions and external service state.

Do not universally reject development builds. If the target question is development behaviour, capture it as such. If the target is the shipped production product, build and serve the production artifact and do not substitute a development server. Never compare unlike build modes as though the environments were equivalent; either align them or report the difference as a threat/limitation.

Do not impose a universal 1100 ms delay or exactly two reads. Select repeated reads and execution counts according to the system's timing and variability. For stable pages, a small repeat check may be enough; for asynchronous, scheduled, random or load-dependent behaviour, use a suitable observation window and multiple executions. Record the sampling strategy, timestamps, observed variability and stopping criteria. If stability cannot be established, report it rather than hiding it through normalization.

## 9. Evidence model and retention

Every observation should be traceable to:
- Target and build/revision.
- Scenario execution or explicit runtime interval.
- Subject and facet.
- Conditions, trigger and method.
- Timestamp/order/correlation where relevant.
- Raw typed payload.
- Evidence artifact(s) and provenance.
- Status, limitations, redactions and uncertainty.

Retain the most useful combination of structured captures, screenshots/video, network traces, logs, database snapshots, process metrics, test outputs and source references. Hash retained artifacts where practical. Record tool names/versions and capture configuration. A screenshot alone cannot establish hidden hierarchy, computed values, persistence, API behaviour or business rules.

## 10. Comparison and matching

Compare independent implementations by corresponding software meaning and evidence, not by requiring identical internal code, class names, database engines or framework structures.

Use explicit scenario/condition alignment first. Match subjects and dimensions using stable domain identifiers, semantic roles, relationships and evidence. Positional paths may help for ordered structures but must not be the sole universal identity. When a match is ambiguous, preserve ambiguity instead of guessing.

Compare at the appropriate level:
- Exact values when exactness is required.
- Canonical/normalized values when differences are demonstrably representational.
- Semantic outcomes when technologies encode equivalent meaning differently.
- Tolerance-based measurements for declared numeric/performance dimensions.

Every normalization must be named, versioned, deterministic where possible and justified. Preserve raw values. Never normalize away meaningful ordering, precision, nullability, identity, error distinctions or state changes.

A structural mismatch should be reported with evidence, but it should not automatically suppress independent comparisons that remain valid. Continue comparing unaffected subjects/dimensions and clearly mark dependent comparisons that cannot be made.

## 11. Verification beyond visual/runtime matching

For each declared scope, verify the relevant facets independently and cross-check linked behaviour:
- Interface and accessibility: rendered output, structure, content, semantics, states, responsive variants and input methods.
- Functionality and behaviour: every in-scope action, trigger, transition, output and side effect.
- Business rules: decision tables, boundaries, invalid inputs, calculations, constraints and rule precedence.
- Data: values, types, transformations, validation and serialization.
- Persistence: writes, reads, transaction outcomes, consistency and restart durability.
- API and integrations: real protocol exchanges, response/error contracts and dependency outcomes.
- Identity, authorization and security: actor context, permitted/denied actions, session lifecycle and controls, within authorized scope.
- Messaging/background processing: delivery, timing, retries, scheduling, cancellation and recovery.
- Errors and recovery: failure injection where safe, error exposure, fallback, retry and compensation.
- Configuration: effective values, precedence and behaviour changes.
- Performance/resources: declared workloads, measurements and budgets.
- Deployment/operations: production build, startup, routing, health, logs and deployment-specific behaviour when included in scope.

A successful UI comparison does not prove the business logic or persistence is correct. A passing unit test does not prove the actual running interface matches. Use multiple verification layers and link them to the same declared properties.

## 12. Completeness and result vocabulary

Use the current repository's explicit property-inventory states:
- captured
- partial
- not observed
- unknown
- unavailable
- conflicting
- source-inferred
- not applicable
- excluded

Explain every not-applicable or excluded item. A required property in partial, not-observed, unknown, unavailable, conflicting or source-inferred state remains unresolved for replication completeness.

Keep inventory completeness separate from comparison agreement. It is possible for every captured item to match while both captures remain incomplete. Do not claim faithful replication while required properties remain unresolved.

For comparison dimensions, use the repository's result classes:
- match
- mismatch
- missing
- additional
- unknown
- conflicting
- not-comparable

Use PASS / FAIL / NOT RUN for executable checks where that vocabulary fits. Do not collapse all these vocabularies into one status field.

## 13. Security, privacy and safe execution

- Obtain authorization for every target and test.
- Prefer isolated test environments and synthetic fixtures.
- Do not perform destructive operations, irreversible actions, load tests or security probes on production without explicit authorization and a safe plan.
- Never commit secrets, access tokens, private customer data or unredacted sensitive evidence.
- Preserve enough evidence to audit redaction without exposing the protected value.
- Clean up test data and temporary resources when safe and within scope.

## 14. Required deliverables for a capture/replication task

Produce, as applicable:
1. System boundary and environment manifest.
2. Scenario catalogue and execution records.
3. Replication property inventory.
4. Machine-readable Software Rules capture(s).
5. Evidence directory and provenance manifest.
6. Schema and cross-record integrity validation results.
7. Comparison report with per-dimension outcomes.
8. Completeness report, separate from agreement.
9. Limitations, exclusions, unresolved questions and threats to validity.
10. Reproducible commands/tool versions and a handoff tracker.

Use the repository's existing schemas and validators where they represent the captured data. Do not force a new property into an unrelated field merely to make validation pass. If the schema cannot express a required observation, document the gap and propose a versioned schema extension; do not silently alter the normative model.

## 15. Completion gate

A replication task is complete only when:
- The declared system boundary and scope are explicit.
- The property inventory has been reviewed for exhaustiveness against that scope.
- Every required property has adequate evidence or the task remains incomplete.
- Reference and candidate executions are comparable under documented conditions.
- Relevant facet comparisons and cross-facet side effects have been verified.
- Schema and cross-record integrity checks pass.
- No required mismatch or unresolved evidence gap is hidden.
- The report's conclusion is bounded to the tested scope.
- Reproduction instructions and evidence are retained.

A green test run or matching screenshot is never, by itself, proof of complete replication.

## 16. Current repository source map

Use these maintained files as the normative source of detail:
- `specification/CORE.md`
- `specification/OBSERVATION-MODEL.md`
- `specification/EVIDENCE-AND-PROVENANCE.md`
- `specification/REPLICATION-COMPLETENESS.md`
- `specification/RULE-CLASSIFICATION.md`
- `specification/SOURCE-DERIVED-RULES.md`
- `facets/README.md` and all 15 facet specifications
- `comparison/README.md` and all comparison specifications
- `schemas/v1/`
- `examples/CAPTURE-AGENT-GUIDE.md`
- `conformance/validation/`, `conformance/integrity/` and `conformance/runtime/`

This skill guides an agent through those sources. It does not supersede the normative specification or claim that the current draft is universally complete.
