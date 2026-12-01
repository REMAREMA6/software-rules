This file is a merged representation of selected Software Rules source files, generated for agent consumption.

<file_summary>
  <purpose>
    Consolidated Software Rules capture-and-replication skill and the supporting specification,
    facet definitions, schemas, comparison rules, and conformance tooling.
  </purpose>
  <repository>REMAREMA6/software-rules</repository>
  <source_branch>software-rules-agent-skill</source_branch>
  <generated_at>2026-12-01</generated_at>
  <specification_version>0.3.0-draft</specification_version>
  <schema_version>0.2.0-draft</schema_version>
  <source_file_count>64</source_file_count>
  <source_files>
    <file>README.md</file>
    <file>skills/software-rules/SKILL.md</file>
    <file>specification/CORE.md</file>
    <file>specification/OBSERVATION-MODEL.md</file>
    <file>specification/EVIDENCE-AND-PROVENANCE.md</file>
    <file>specification/PRINCIPLES.md</file>
    <file>specification/REPLICATION-COMPLETENESS.md</file>
    <file>specification/RULE-CLASSIFICATION.md</file>
    <file>specification/SOURCE-DERIVED-RULES.md</file>
    <file>specification/TERMINOLOGY.md</file>
    <file>specification/SCHEMA-DESIGN.md</file>
    <file>specification/VERSIONING.md</file>
    <file>facets/README.md</file>
    <file>facets/FACET-BOUNDARIES.md</file>
    <file>facets/interface/README.md</file>
    <file>facets/behavior/README.md</file>
    <file>facets/business-rules/README.md</file>
    <file>facets/data/README.md</file>
    <file>facets/persistence/README.md</file>
    <file>facets/api/README.md</file>
    <file>facets/messaging/README.md</file>
    <file>facets/identity-authentication/README.md</file>
    <file>facets/authorization-permissions/README.md</file>
    <file>facets/security-controls/README.md</file>
    <file>facets/background-processing/README.md</file>
    <file>facets/errors-recovery/README.md</file>
    <file>facets/integrations/README.md</file>
    <file>facets/configuration/README.md</file>
    <file>facets/performance-resource-behaviour/README.md</file>
    <file>comparison/README.md</file>
    <file>comparison/COMPARISON-MODEL.md</file>
    <file>comparison/NORMALIZATION.md</file>
    <file>comparison/MATCHING-RULES.md</file>
    <file>comparison/DIFFERENCE-CLASSIFICATION.md</file>
    <file>comparison/COVERAGE-AND-LIMITATIONS.md</file>
    <file>examples/CAPTURE-AGENT-GUIDE.md</file>
    <file>schemas/v1/README.md</file>
    <file>schemas/v1/capture.schema.json</file>
    <file>schemas/v1/records.schema.json</file>
    <file>schemas/v1/facet-payloads.schema.json</file>
    <file>schemas/v1/comparison-report.schema.json</file>
    <file>schemas/v1/facets/interface.schema.json</file>
    <file>schemas/v1/facets/behavior.schema.json</file>
    <file>schemas/v1/facets/business-rules.schema.json</file>
    <file>schemas/v1/facets/data.schema.json</file>
    <file>schemas/v1/facets/persistence.schema.json</file>
    <file>schemas/v1/facets/api.schema.json</file>
    <file>schemas/v1/facets/messaging.schema.json</file>
    <file>schemas/v1/facets/identity-authentication.schema.json</file>
    <file>schemas/v1/facets/authorization-permissions.schema.json</file>
    <file>schemas/v1/facets/security-controls.schema.json</file>
    <file>schemas/v1/facets/background-processing.schema.json</file>
    <file>schemas/v1/facets/errors-recovery.schema.json</file>
    <file>schemas/v1/facets/integrations.schema.json</file>
    <file>schemas/v1/facets/configuration.schema.json</file>
    <file>schemas/v1/facets/performance-resource-behaviour.schema.json</file>
    <file>conformance/runtime/README.md</file>
    <file>conformance/runtime/capture.mjs</file>
    <file>conformance/validation/README.md</file>
    <file>conformance/validation/completeness.mjs</file>
    <file>conformance/validation/validate.mjs</file>
    <file>conformance/integrity/README.md</file>
    <file>conformance/integrity/validate-integrity.mjs</file>
    <file>conformance/validation/validate-skill.mjs</file>
  </source_files>
  <bundle_note>
    This RepoMix is generated from the Software Rules repository source files listed in
    this manifest. It is a consolidated agent-consumption bundle, not a separate normative
    specification. The repository's current specifications and schemas remain authoritative.
    Runtime Parity is not an active system or dependency; references to it are historical only.
  </bundle_note>
</file_summary>

<directory_structure>
README.md
skills/software-rules/SKILL.md
specification/CORE.md
specification/OBSERVATION-MODEL.md
specification/EVIDENCE-AND-PROVENANCE.md
specification/PRINCIPLES.md
specification/REPLICATION-COMPLETENESS.md
specification/RULE-CLASSIFICATION.md
specification/SOURCE-DERIVED-RULES.md
specification/TERMINOLOGY.md
specification/SCHEMA-DESIGN.md
specification/VERSIONING.md
facets/README.md
facets/FACET-BOUNDARIES.md
facets/interface/README.md
facets/behavior/README.md
facets/business-rules/README.md
facets/data/README.md
facets/persistence/README.md
facets/api/README.md
facets/messaging/README.md
facets/identity-authentication/README.md
facets/authorization-permissions/README.md
facets/security-controls/README.md
facets/background-processing/README.md
facets/errors-recovery/README.md
facets/integrations/README.md
facets/configuration/README.md
facets/performance-resource-behaviour/README.md
comparison/README.md
comparison/COMPARISON-MODEL.md
comparison/NORMALIZATION.md
comparison/MATCHING-RULES.md
comparison/DIFFERENCE-CLASSIFICATION.md
comparison/COVERAGE-AND-LIMITATIONS.md
examples/CAPTURE-AGENT-GUIDE.md
schemas/v1/README.md
schemas/v1/capture.schema.json
schemas/v1/records.schema.json
schemas/v1/facet-payloads.schema.json
schemas/v1/comparison-report.schema.json
schemas/v1/facets/interface.schema.json
schemas/v1/facets/behavior.schema.json
schemas/v1/facets/business-rules.schema.json
schemas/v1/facets/data.schema.json
schemas/v1/facets/persistence.schema.json
schemas/v1/facets/api.schema.json
schemas/v1/facets/messaging.schema.json
schemas/v1/facets/identity-authentication.schema.json
schemas/v1/facets/authorization-permissions.schema.json
schemas/v1/facets/security-controls.schema.json
schemas/v1/facets/background-processing.schema.json
schemas/v1/facets/errors-recovery.schema.json
schemas/v1/facets/integrations.schema.json
schemas/v1/facets/configuration.schema.json
schemas/v1/facets/performance-resource-behaviour.schema.json
conformance/runtime/README.md
conformance/runtime/capture.mjs
conformance/validation/README.md
conformance/validation/completeness.mjs
conformance/validation/validate.mjs
conformance/validation/validate-skill.mjs
conformance/integrity/README.md
conformance/integrity/validate-integrity.mjs
</directory_structure>

<files>
<file path="README.md">
# Software Rules

A technology-independent, evidence-backed specification for capturing software rules and reproducing declared software scopes across different technologies and stacks.

**Current release:** Software Rules 0.3.0 (Draft). **Schema:** 0.2.0 (Draft). This is a pre-stable release; see the [release snapshot](releases/0.3.0-draft/README.md) and [known limitations](PHASE7-RELEASE-AUDIT.md).

## Project navigation

- [Project plan and target repository structure](PLAN.md)
- [Progress tracker and handoff context](TRACKER.md)
- [Contribution workflow](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)
- [Design decisions](research/DESIGN-DECISIONS.md)
- [Software Rules capture and replication agent skill](skills/software-rules/SKILL.md)
- [Consolidated Software Rules RepoMix bundle](SOFTWARE-RULES-REPOMIX.md)
- [Maturity and versioning policy](specification/VERSIONING.md)
- [Maintenance and release policy](MAINTENANCE.md)
- [Phase 7 specification review and release audit](PHASE7-RELEASE-AUDIT.md)
- [Software Rules 0.3.0 draft release snapshot](releases/0.3.0-draft/README.md)
- [Standards and prior-art review](research/STANDARDS-REVIEW.md)
- [Research references](research/REFERENCES.md)
- [Core model](specification/CORE.md)
- [Terminology](specification/TERMINOLOGY.md)
- [Core principles](specification/PRINCIPLES.md)
- [Replication completeness rule](specification/REPLICATION-COMPLETENESS.md)
- [Rule classification](specification/RULE-CLASSIFICATION.md)
- [Observation model](specification/OBSERVATION-MODEL.md)
- [Evidence and provenance](specification/EVIDENCE-AND-PROVENANCE.md)
- [Source-derived rules](specification/SOURCE-DERIVED-RULES.md)
- [Facet catalogue](facets/README.md)
- [Facet boundaries](facets/FACET-BOUNDARIES.md)
- [Interface facet](facets/interface/README.md)
- [Schema design](specification/SCHEMA-DESIGN.md)
- [Draft schema index](schemas/v1/README.md)
- [Validation instructions](conformance/validation/README.md)
- [Cross-record integrity validation](conformance/integrity/README.md)
- [Runtime browser capture and pixel conformance harness](conformance/runtime/README.md)
- [Capture-agent guidance](examples/CAPTURE-AGENT-GUIDE.md)
- [Phase 6 cross-repository replication programme](examples/CROSS-REPOSITORY-REPLICATION-PROGRAM.md)
- [Phase 6 source repository register](examples/cross-repository/sources/README.md)
- [Independent replication lab](conformance/replication-lab/README.md)
- [Phase 6 final exit audit and 24-case evidence corpus](conformance/replication-lab/PHASE6-EXIT-AUDIT.md)
- [Legacy Phase 6 facet notes](examples/PHASE-6-FACET-EXPANSION.md)
- [Phase 6 Task Board conformance system](examples/task-board/README.md)
- [Phase 6 Task Board evidence audit](examples/task-board/PHASE-6-AUDIT.md)
- [BullMQ retry-policy case](conformance/replication-lab/cases/BMQ-ER-002/CASE.md)
- [Task Board 15-facet applicability assessment](examples/task-board/FACET-APPLICABILITY.md)
- [Empirical reference capture](examples/task-board/captures/reference.capture.json)
- [Empirical independent capture](examples/task-board/captures/independent.capture.json)
- [Deliberate-difference capture](examples/task-board/captures/independent-mutated.capture.json)
- [Comparison specification](comparison/README.md)
- [Comparison model](comparison/COMPARISON-MODEL.md)
- [Normalization rules](comparison/NORMALIZATION.md)
- [Matching rules](comparison/MATCHING-RULES.md)
- [Difference classification](comparison/DIFFERENCE-CLASSIFICATION.md)
- [Coverage and limitations](comparison/COVERAGE-AND-LIMITATIONS.md)

When resuming work in a new chat, read `PLAN.md` and `TRACKER.md` after this introduction. The tracker records the current phase, completed work, blockers, and next action.

## Purpose

Software Rules exists to capture the complete, technology-independent rules needed to reproduce a declared scope of software in an independent implementation, regardless of language, framework, platform, or stack. Runtime observation and comparison provide the evidence and conformance process for that replication purpose; matching a limited set of captured properties is not sufficient.

The format is intended to support this workflow:

1. Observe a reference system under documented conditions.
2. Capture its observable rules in a standard, machine-readable format.
3. Build an independent implementation using any suitable technology.
4. Capture the implementation under equivalent conditions.
5. Compare the captures and identify differences.

## Core model

The common model separates scenario definitions, individual scenario executions, observations, evidence artifacts, and rules. A rule is a scoped claim supported or challenged by observations; it is not the observation itself. The shared model provides common identity, context, provenance, and coverage while each facet retains a typed payload.

See the [observation model](specification/OBSERVATION-MODEL.md) and [core model](specification/CORE.md).

## Rule evidence classes

- **Runtime rules** are established by observing the system while it is running. Each observation must identify its trigger, conditions, result, and supporting evidence.
- **Source-derived rules** are inferred from source code when runtime observation cannot establish a fact. They must remain explicitly labelled as source-derived and must not be presented as verified runtime behaviour.

These classes must remain distinguishable in storage and comparison.

## Design principles

- **Technology independence:** describe observable meaning, not framework-specific implementation.
- **Evidence and provenance:** every captured rule records how it was established.
- **Facet-specific structure:** different parts of software require appropriate typed representations, not one generic collection of prose.
- **Comparable output:** equivalent observations should have canonical representations that can be compared by tools.
- **Explicit uncertainty:** unknown, unobserved, inferred, and verified are distinct states.
- **Bounded claims:** matching captures establish agreement only for the scenarios and conditions actually covered; they do not prove universal equivalence.

## Specification status

This repository is the home of the format specification, schemas, examples, and comparison rules. The format is under development; individual documents must state their version and maturity. See the [maturity and versioning policy](specification/VERSIONING.md).

## Facet specifications

The current draft defines 15 observation facets. See the [facet catalogue](facets/README.md) for the full list and [boundary matrix](facets/FACET-BOUNDARIES.md) for overlap rules. Each facet has its own conceptual payload inventory and a corresponding draft JSON Schema payload under `schemas/v1/facets/`. The schemas formalize structure but are not a stable release or empirical captures.

## Agent workflow work

The repository provides an agent-ready draft of the Software Rules capture-and-replication skill as the operational workflow over the specification. Software Rules is the sole active system; no separate legacy capture system is a dependency. It does not replace the normative documents or claim that all possible property classes have been captured. See [D-015](research/DESIGN-DECISIONS.md) for the naming and scope decision.

## Remaining specification work

- [x] Cross-repository, cross-stack replication and conformance (Phase 6; 24 accepted bounded cases; see [cross-repository programme](examples/CROSS-REPOSITORY-REPLICATION-PROGRAM.md) and [replication lab](conformance/replication-lab/README.md))
- [ ] Final review, versioned release, and maintenance process (Phase 7; unblocked)

The draft capture schemas, comparison-report schema, structural fixtures, and comparison methodology are available under `schemas/v1/`, `conformance/validation/`, and `comparison/`.

## Scope boundary

The specification describes what can be established about a running system and records source-derived information separately when necessary. It does not treat source code, design intent, or an unexecuted declaration as proof of runtime behaviour.
</file>

<file path="skills/software-rules/SKILL.md">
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
</file>

<file path="specification/CORE.md">
# Software Rules Core Model

**Maturity:** Draft — Software Rules specification 0.3.0.

## 1. Purpose

The core model defines the minimum shared structure for capturing and comparing software behaviour without prescribing a programming language, framework, runtime, or deployment architecture. Facet payloads belong in their own specifications.

## 2. Conceptual record groups

1. **Capture identity:** format version, capture ID, purpose, scope, and capture time.
2. **Target identity:** system, boundary, build/revision, environment, and relevant configuration.
3. **Coverage:** facets, subjects, scenarios, conditions, and observable dimensions examined or omitted.
4. **Scenario definition:** reusable preconditions, triggers, actions, inputs, expected outcomes, and observable questions.
5. **Scenario execution:** one actual attempt with actual context, timing, actions, status, and deviations.
6. **Observation:** bounded runtime finding with subject, facet, method, time/order, raw value, optional normalized value, and limitations.
7. **Evidence:** artifacts supporting observations or source-derived inferences.
8. **Runtime rule:** scoped proposition supported, qualified, or contradicted by runtime observations.
9. **Source-derived rule:** separate proposition inferred from source artifacts.
10. **Declared contract:** independently identified statement of intended/permitted behaviour.

Not every partial capture contains every group. Requiredness depends on record class and declared scope. Absence must be represented honestly.

A replication-oriented capture additionally declares a **replication scope** and a **property inventory**. The inventory enumerates the rules and properties required to reproduce that scope, records each item's capture state, and links captured items to runtime observations and evidence. Its completeness assessment is separate from ordinary observation coverage.

## 3. Relationship requirements

The model must express:
- A capture references targets, scenarios, executions, observations, rules, contracts, evidence, and coverage.
- A scenario has zero or more executions.
- An execution occurs against one identified target/build and has zero or more observations.
- An observation belongs to one execution or explicitly scoped runtime interval.
- An observation links to evidence, unless evidence retention is explicitly unavailable and recorded.
- A runtime rule is supported, qualified, or contradicted by runtime observations.
- A source-derived rule links to source artifacts and its inference.
- A declared contract links to its artifact and may be compared with runtime observations/rules.
- Cross-facet records may be correlated where evidence supports the relationship.
- Every comparison result is scoped to identified captures and coverage.

## 4. Common observation envelope

Every facet observation should conceptually provide:

| Group | Meaning |
|---|---|
| Identity | Stable observation ID and record type. |
| Scope | Capture, target, subject/component, and facet. |
| Execution | Scenario execution or declared runtime interval. |
| Conditions | Relevant preconditions and execution context. |
| Trigger | Trigger/action/event relevant to the observation. |
| Method | Runtime observation class and concrete capture method. |
| Time/order | Observation time/interval and sequence/correlation where available. |
| Payload | Typed facet-specific observed fact. |
| Raw evidence | Raw value or evidence artifact reference. |
| Normalization | Optional normalized value and transformation provenance. |
| Status/limits | Missingness, partiality, uncertainty, redaction, and known limitations. |

This is a conceptual checklist, not a frozen list of serialized properties. Facets may add fields. If a field cannot be established or is not applicable, record that distinction.

## 5. Evidence-class separation

Runtime observations, source-derived inferences, and declared contracts must have distinguishable record types and provenance paths. No generic evidence field may erase the distinction between an observed runtime value, a source inference, and a declared contract.

## 6. Comparison boundary

Before records can be compared, establish target/scope alignment, scenario/condition alignment, facet/dimension compatibility, normalization compatibility, and sufficient coverage/evidence. For replication claims, assess both observed agreement and each capture's replication-scope completeness. Otherwise report unknown or not comparable rather than passing by default.

## 7. Versioning

A capture identifies the Software Rules format/schema version. Target build/version is a separate identity. Later schema versions may add fields/facets; tools claiming lossless handling must preserve unknown extension data under the declared extension policy. Compatibility and migration policy are defined in `specification/VERSIONING.md` and `schemas/v1/README.md`. The current 0.2.0 schema is Draft and does not guarantee backward compatibility.

</file>

<file path="specification/OBSERVATION-MODEL.md">
# Observation Model

**Maturity:** Draft — Software Rules specification 0.3.0.  
**Purpose:** Define the shared conceptual structure for capturing rules and supporting observations across unlike facets.  
**Important:** The current draft JSON Schema mapping is version 0.2.0 under `schemas/v1/`. This document defines conceptual meaning; the schema defines current serialized field names, types, cardinalities, and structural requiredness. Neither establishes that a particular capture's property inventory is exhaustive.

## 1. Model overview

Software Rules separates the reusable scenario, one actual execution, the facts recorded, the evidence retained, and the rule inferred from those facts.

~~~text
Capture
├── Target identity and system boundary
├── Scope, environment, configuration, and coverage
├── Scenario definitions
│   └── Scenario executions
│       ├── Actual context, inputs, triggers, and actions
│       ├── Execution status and timing
│       └── Observations
│           ├── Raw values
│           ├── Optional normalized values
│           └── Evidence references
├── Runtime rules
│   ├── Applicability conditions and proposition
│   └── Supporting / qualifying / contradicting observations
├── Source-derived rules
│   └── Source artifacts and inference provenance
└── Declared contracts
    └── Artifact identity, version, and scope
~~~

This is a logical relationship model; it does not require one physical file per entity.

## 2. Core entities

### Capture
Top-level bounded collection. Identifies capture ID, format version, purpose, scope, target, boundary, build/revision, environment/configuration, capture times, collector, included facets, planned coverage, linked records, and known limitations. A capture may be partial.

### Target and system boundary
Target identity describes the specific instance/build examined, not merely the product name. Boundary states what is inside the target and what remains an external actor or dependency.

### Scenario
Reusable examination description: ID/purpose, facet and subject, preconditions/initial state, actor/initiator, trigger and ordered actions, inputs, expected outcomes and their source, observable questions/dimensions, and stopping criteria. A scenario is not evidence that it ran.

### Scenario execution
One actual attempt, with its own identity. Records scenario reference, target/build/environment actually used, actual initial conditions, actor/trigger/inputs/actions, start/end times, sequence/correlation, execution status, observations/evidence, and deviations from the scenario definition. A scenario can have many executions; repetitions may reveal nondeterminism or state dependence.

### Observation
One bounded finding tied to an execution or explicitly identified runtime interval. Records observation ID, execution reference, subject/component/facet, method class and concrete method, time/sequence, facet-specific kind/payload, raw value or evidence reference, optional normalized value/transformation, relevant conditions, and limitations/status. Keep observations as atomic as practical; facets define atomicity for structures such as a DOM tree or trace.

### Rule
Reusable proposition supported by observations or separately inferred from source artifacts. Records rule ID/class, facet/subject scope, proposition, applicability conditions/trigger, claimed response/constraint/transition, status/history, supporting/qualifying/contradicting references, and coverage limitations. One rule may have many observations; one observation may support multiple rules.

### Evidence artifact
Retained material supporting an observation or source inference. It may be embedded or externally referenced and carries type, origin, capture time, integrity, redaction, and access/retention metadata as appropriate.

### Declared contract
Independent artifact describing intended/permitted behaviour. It can be linked to scenarios, rules, and observations. A runtime mismatch must remain visible without altering either record.

## 3. Expected outcome, actual outcome, and evaluation

Keep three things separate:
1. **Expected outcome:** predeclared prediction, requirement, or oracle with its origin.
2. **Actual outcome:** what observations establish.
3. **Evaluation:** comparison between expected and actual, including method and limitations.

Evaluation may be pass, fail, inconclusive, or not evaluated. It must not overwrite the underlying observation.

## 4. Observation method classes

| Class | What it observes | Example | Main limitation |
|---|---|---|---|
| External black-box | Behaviour exposed at system boundary | User action and visible result; request/response; output file | Hidden state/side effects may remain unknown |
| Platform/runtime inspection | Actual state/structure exposed by executing platform | DOM/computed style; accessibility tree; runtime database state | Limited to exposed fields and access |
| Runtime instrumentation | Events/operations collected from executing target | Trace/span; structured event; metric | Sampling, instrumentation gaps, observer effects |

All three are runtime methods when evidence is tied to actual execution. Source code/static configuration/contracts are source or declaration evidence, not runtime methods.

## 5. Conditions and execution context

Record conditions needed to reproduce, interpret, or compare an observation. Depending on the facet, these may include target build, feature flags, platform/browser/device/runtime version, configuration, locale/timezone, actor role/permissions, initial state/data, dependency state, network conditions, inputs, and timing constraints.

Do not record every conceivable detail indiscriminately. If a potentially relevant condition is unknown, mark it unknown rather than assuming a default.

## 6. State, outputs, and side effects

Facet observations may describe:
- Value or structure exposed by the target.
- State snapshot at a point in time.
- State transition/delta between identified points.
- Returned/emitted output.
- Published event/message.
- Durable or externally visible side effect.
- Error/failure/recovery action.
- Measurement with unit and measurement method.

The common model names these categories; the facet payload defines their exact structure and semantics.

## 7. Coverage model

Coverage is declared against scope, not represented only as an unexplained percentage. It should describe facets/subjects in scope; scenarios planned, attempted, completed, skipped; conditions/inputs exercised; observable dimensions captured; and sampling, filtering, redaction, instrumentation gaps, and exclusions.

Coverage states:
- **Planned:** intended for examination.
- **Attempted:** execution or inspection initiated.
- **Observed:** evidence recorded for the dimension.
- **Partial:** some evidence exists but the dimension is incompletely captured.
- **Unavailable:** could not be obtained.
- **Not observed:** no observation recorded; reason may be unknown.
- **Not applicable:** dimension does not apply to stated scope.

A completed scenario does not imply full facet coverage. A DOM snapshot may cover the captured tree while omitting later states, routes, network effects, or other viewport conditions.

## 8. Missingness and conflict

Distinguish an observed empty/absent value from not observed, unknown, unavailable, not applicable, redacted/withheld, and conflicting evidence. Do not collapse these into null, false, zero, or an empty collection unless the facet explicitly defines that meaning.

## 9. Cross-facet model tests

These are illustrative conceptual tests, not captures from a real product and not final schemas.

### Interface: resolved runtime layout

**Scenario:** Open a page at a specified viewport and inspect a named region after a defined ready condition.

**Execution context:** Target build, browser/version, operating system, viewport dimensions, device scale factor, locale, and relevant user state.

**Trigger:** Navigate to the page and wait for the defined ready condition.

**Observations:** Platform/runtime inspection records the rendered element hierarchy; capture-local node identity and parent relationships; resolved/computed style values; geometry; visibility; stacking order/context; accessibility semantics; and asset references where available. A screenshot may be retained as evidence but does not replace structured hierarchy and resolved values.

**Rule proposition:** Under the specified target and viewport conditions, the named region renders with the captured hierarchy and resolved layout properties.

**Evidence:** DOM/runtime snapshot, computed-style data, geometry, accessibility snapshot, screenshot, and capture metadata.

**Coverage limits:** One execution covers only the captured route, state, viewport, and time. It does not establish all breakpoints, interactive states, browser engines, or asynchronous states.

### API: request/response behaviour

**Scenario:** Send a request with specified method, path, headers, identity context, and body to a named endpoint.

**Execution context:** Target build, endpoint/environment, authentication context, relevant configuration, and dependency state.

**Trigger:** Submit the request.

**Observations:** External observation records the request actually sent and response status, headers, and body. Runtime instrumentation may separately record server operation spans and dependency calls. An authorized runtime inspection may observe relevant durable state before/after. Timing measurements include units and measurement boundaries.

**Rule proposition:** Under the stated request and execution conditions, the endpoint returns the captured response and any observed side effects.

**Evidence:** Raw request/response, trace/span references, timing record, and state diff where applicable.

**Coverage limits:** One request does not establish all input classes, authorization contexts, concurrency cases, retries, or dependency failures. A response alone does not prove a durable write occurred.

### Shared and facet-specific concepts

| Concept | Interface | API |
|---|---|---|
| Target | Application build | Service build/deployment |
| Scenario | Load page at viewport | Send request to endpoint |
| Execution | One page-load attempt | One request attempt |
| Trigger | Navigation | HTTP request |
| Conditions | Browser, viewport, route, user state | Headers, identity, config, dependency state |
| Observation | DOM/layout/accessibility fact | Status/header/body/timing fact |
| Method | Platform/runtime inspection | External observation and/or instrumentation |
| Evidence | DOM snapshot, screenshot, geometry | Request/response, trace, state diff |
| Rule | Conditional rendering/layout proposition | Conditional request/response proposition |
| Coverage limit | States/routes/viewports not exercised | Inputs/auth contexts/failures not exercised |

The shared model works because both examples identify target, scenario, execution, conditions, trigger, observation, method, evidence, rule, and coverage. Their payloads remain facet-specific. This supports a shared conceptual envelope without forcing a universal observation payload.

## 10. Remaining design limits

The current draft has serialized common records and 15 typed facet payloads, plus versioned normalization, matching, comparison, and conformance rules. The following remain explicit pre-stable work rather than uncompleted Phase 2–5 tasks:

- Add a distinct `specificationVersion` field to capture manifests; the current captures identify schema version 0.2.0 and rely on release provenance for the overall specification version.
- Expand platform-specific adapters and facet payloads as new source-backed property classes are encountered.
- Continue testing identifier alignment, semantic evaluators, and tolerance profiles against new independent implementations.
- Keep completeness inventory exhaustiveness as an expert scope-review responsibility; structural validators cannot prove that no relevant property was omitted.
- Define stable 1.0.0 compatibility, migration, and formal conformance levels only after the readiness criteria in `specification/VERSIONING.md` are met.

</file>

<file path="specification/EVIDENCE-AND-PROVENANCE.md">
# Evidence and Provenance

**Maturity:** Draft — Software Rules specification 0.3.0.

## 1. Three distinct levels

1. **Claim:** a rule proposition about the target.
2. **Finding:** an observation or source-derived inference.
3. **Evidence artifact:** retained material supporting inspection of the finding.

A claim without traceable support remains proposed, not an established runtime rule.

## 2. Runtime observation methods

Every runtime observation identifies one of these classes.

### External black-box observation
Interaction through the exposed system boundary without relying on internal runtime inspection. Examples: UI interaction and visible result, HTTP request/response, message delivery observed at a boundary, or generated output. Hidden state and side effects may remain unknown.

### Platform/runtime inspection
Inspection of actual state/structure exposed by the executing platform. Examples: DOM and computed styles, accessibility tree, native UI hierarchy, runtime process/job state, or authorized database state. Record platform, interface, version, access scope, and fields exposed.

### Runtime instrumentation
Evidence collected by instrumentation attached to or embedded in an executing target. Examples: traces/spans, structured events/logs, metrics, profiling, or instrumented state transitions. Record instrumentation version/configuration, sampling, collection gaps, and known observer effects.

These are all runtime methods when tied to actual execution, but they are not interchangeable. Reading source code, static configuration, or a contract is not a runtime method.

## 3. Source and declaration methods

For source-derived findings, record artifact identity/type/origin, immutable revision where possible, path and location, retrieval time/method, excerpt or digest where permitted, inference and assumptions, and whether reachability/deployment/execution was independently established.

For declared contracts, record issuer, artifact identity/version, scope, and relevant statement. Contracts may be machine-readable but remain declarations until compared with runtime evidence.

## 4. Minimum observation provenance

An observation should be traceable to:
- Capture and capture target.
- Scenario execution, or an explicitly identified runtime interval.
- Subject and facet.
- Method class and concrete tool/procedure.
- Observation time/interval and sequence where available.
- Raw value or durable evidence reference.
- Normalization/transformation, if any.
- Collector/agent identity and version where relevant.
- Known limitations, sampling, redaction, and missing data.

Unknown values remain unknown; do not invent defaults.

## 5. Evidence artifact metadata

The current evidence record schema in `schemas/v1/records.schema.json` provides the serialized evidence identity, class, origin, media/location, integrity, redaction, and retention fields where applicable. The conceptual evidence model requires:
- Stable evidence ID.
- Evidence type/media type.
- Origin/target/collector/source artifact.
- Capture time.
- Related execution and observation.
- Embedded content or durable locator.
- Integrity metadata (digest/size) where useful.
- Redaction metadata.
- Retention/access status.

A URL alone may not be durable. Preserve essential evidence or use a stable access-controlled reference and integrity metadata.

## 6. Raw values and transformations

Keep raw evidence and normalized values distinct. For each transformation, identify source value, procedure/version, units, precision/rounding, timezone, ordering, and omitted fields. Preserve enough information to reproduce the normalized value. Do not erase meaningful distinctions.

Example: normalize a duration to milliseconds for comparison while retaining the original numeric value and original unit.

## 7. Time, ordering, and correlation

Record event/observation time separately from record creation time. Where relevant, preserve timezone/offset or monotonic-clock basis, sequence, clock source/uncertainty, and correlation identifiers. Wall-clock timestamps from different hosts may not align. Do not infer causality merely from close timestamps.

## 8. Integrity, privacy, and security

Captures may expose credentials, session identifiers, personal data, proprietary content, or sensitive internals. Capture procedures should minimize collection, redact secrets before sharing, record redaction, restrict access, define retention, and preserve integrity metadata.

Redacted/withheld values must not be represented as empty strings, null values, or observed absence. A capture may omit sensitive values, but coverage and limitations must disclose the omission.

## 9. Evidence quality

Do not use one unqualified numeric confidence score as a substitute for evidence description. Record relevant dimensions separately: directness, completeness/sampling, method reliability, correlation to execution, reproducibility, and integrity. No universal scoring formula is prescribed in this draft; evidence quality must be assessed against the property and method rather than reduced to one confidence score.

</file>

<file path="specification/PRINCIPLES.md">
# Core Principles

**Maturity:** Draft — Software Rules specification 0.3.0.

These principles govern captures, facet specifications, schemas, and comparisons.

1. **Describe observed behaviour, not presumed design.** Source code, diagrams, comments, and contracts may guide investigation but cannot substitute for runtime evidence.
2. **Separate claims from evidence.** A rule is a proposition; an observation is a bounded fact from an execution; evidence is the retained material supporting it. Keep them separately identifiable and linked.
3. **Preserve evidence class.** Runtime observations, source-derived inferences, and declared contracts must remain distinguishable in storage and comparison.
4. **Record the method.** Every observation identifies how it was obtained. External observation, platform/runtime inspection, and runtime instrumentation have different capabilities and limitations.
5. **Make uncertainty explicit.** Unknown, not observed, unavailable, not applicable, conflicting, and inferred are distinct. Missing data is never silently false, zero, empty, absent, or passing.
6. **Preserve raw and normalized information.** Normalization must be documented and must retain a link to the raw value/evidence.
7. **Share the core; type the facets.** Common identity, context, provenance, time, and evidence can be shared. UI geometry, HTTP exchanges, database transactions, and job lifecycles require facet-specific payloads.
8. **Declare scope and coverage.** Identify the target boundary, intended scope, and what was planned, attempted, observed, partially captured, or unavailable.
9. **Preserve ordering and causality where established.** Record time, sequence, and correlation when available. Do not infer causality from temporal proximity alone.
10. **Bound comparison claims.** Compare aligned targets, scenarios, conditions, and dimensions. Report differences and coverage limits. Finite matching captures do not prove universal equivalence.
11. **Separate behavioural identity from implementation identity.** Language, framework, architecture, and deployment details are recorded when relevant, but are not the primary basis of behavioural equivalence.
12. **Protect sensitive data.** Define minimization, redaction, access, retention, and integrity expectations. Redacted data must not appear as an observed empty value.
13. **Version the format.** Keep the common model small and extensible. Facet extensions and schema evolution must be versioned; lossless tools must preserve unknown extension data.

</file>

<file path="specification/REPLICATION-COMPLETENESS.md">
# Replication Completeness Rule

**Status:** Accepted normative project requirement; draft specification 0.3.0. Phase 6 validated the implementation against its declared 24-case corpus; inventory exhaustiveness still requires scope/domain review.  
**Applies to:** Capture planning, facet specifications, capture records, conformance, and comparison.

## 1. Purpose

Software Rules exists to express software in a technology- and stack-independent form so that an independent implementation can reproduce the software's relevant properties across different technologies.

A capture that records only convenient, visible, or easily measurable properties does not fulfil that purpose when omitted properties are necessary to reproduce the declared target.

## 2. Normative rule

> **A capture MUST contain a sufficiently complete, technology-independent specification of every in-scope rule and property necessary to reproduce the declared software scope. A capture MUST NOT be treated as replication-sufficient, and a comparison MUST NOT claim faithful replication or equivalence for that scope, while relevant rules or properties remain uncaptured, unknown, unverified, or otherwise unresolved.**

This requirement applies to every in-scope facet and every relevant state, scenario, condition, and environment in the declared replication scope. It is not satisfied by capturing only a sample of convenient properties and comparing those samples.

## 3. Completeness is relative to an explicit replication scope

Completeness cannot be asserted without first defining what is to be reproduced. Every replication-oriented capture MUST declare:

- the target system and boundary;
- the facets and sub-facets included;
- the components, workflows, states, and outputs included;
- relevant scenarios, triggers, inputs, conditions, and environment constraints;
- the required states, variants, and supported viewport/platform conditions, where applicable;
- exclusions and their rationale;
- the evidence and inspection methods used to establish the rules.

The declared scope MUST be detailed enough to determine what information is required to reproduce the target. A narrow scope can be complete for that narrow scope; it MUST NOT be presented as a complete capture of the entire system.

## 4. Capture every relevant property, not merely a convenient subset

For each in-scope facet, the capture process MUST identify and record all properties and rules that can materially affect reproduction.

Examples include, but are not limited to:

- **Interface:** rendered hierarchy; content and text; typography; fonts; colours; backgrounds; borders; shadows; spacing; sizing; alignment; responsive behaviour; geometry; positioning; clipping; stacking; icons; images and other assets; accessibility semantics; focus and interaction states; loading, empty, error, and populated states; and transitions between relevant UI states.
- **Behaviour and functionality:** triggers; available actions; preconditions; state transitions; outputs; side effects; validation; error handling; and relevant ordering or timing.
- **Business rules and data:** decision conditions; calculations; constraints; data shapes; values; relationships; validation; transformations; and relevant defaults.
- **Persistence and integrations:** durable effects; transaction outcomes; external interactions; and relevant failure/recovery behaviour.
- **System and runtime constraints:** configuration, platform assumptions, permissions, resource constraints, and other conditions that materially affect the declared replication scope.

These are examples, not a closed list. Facet specifications MUST define the applicable property inventory and how investigators determine whether a property is relevant.

For an interface, matching a container's dimensions or a few selected CSS values is not sufficient if other visual, structural, semantic, responsive, asset, or state properties affect the rendered screen. The same principle applies to every other facet.

## 5. Unknowns and gaps prevent a completeness claim

The capture MUST preserve the distinction between:

- captured and supported by adequate evidence;
- partially captured;
- not observed;
- unknown;
- unavailable;
- conflicting;
- inferred from source;
- explicitly excluded from the declared scope; and
- not applicable.

An unknown, unobserved, unavailable, conflicting, or source-inferred property MUST NOT silently be treated as captured, verified, absent, or satisfied.

If a relevant property cannot be observed or established, the capture MUST record the gap and its impact. The capture may still be useful, but it MUST be labelled incomplete for any replication scope that depends on that property.

An exclusion only removes a property from the completeness obligation when it is explicitly declared outside the replication scope. Exclusions MUST NOT be used to conceal a known gap while still claiming whole-scope replication.

## 6. Completeness and comparison are separate determinations

A comparison MUST report at least two independent determinations:

1. **Observed agreement:** whether the properties actually captured on both implementations match under aligned conditions.
2. **Replication-scope completeness:** whether the captures cover all required properties and rules in the declared scope with adequate evidence.

A comparison may report that all captured properties match while also reporting that the capture is incomplete. In that case, the result MUST NOT be described as faithful replication, complete equivalence, or proof that the screens/systems are the same.

A mismatch in any required property is a mismatch. A missing or unresolved required property is a coverage gap or inconclusive result, not a match.

## 7. Required reporting

A replication-oriented capture and comparison MUST make it possible to identify:

- the declared replication scope;
- the required property/rule inventory for that scope;
- which required properties were captured and their evidence;
- which were partially captured, unknown, unobserved, unavailable, conflicting, inferred, or excluded;
- the reason for each gap or exclusion;
- the completeness result and the criteria used to reach it; and
- the difference between agreement among captured properties and completeness for the declared scope.

A completeness result MUST be traceable to the inventory and evidence. A percentage alone is insufficient because it can hide a single critical missing rule among many trivial matches.

## 8. Conformance rule

A capture MUST NOT pass a replication-completeness check merely because its schema is valid, its records are internally linked, or its captured properties compare successfully.

Conformance MUST test both structural validity and whether the declared replication scope has a sufficiently complete, evidence-backed property inventory. Automated validation may check required metadata, references, status accounting, and declared coverage; expert review or additional runtime inspection may still be needed to determine whether the inventory itself omits relevant properties.

## 9. Phase 6 Task Board qualification and current status

The Phase 6 Task Board result establishes agreement only for the interface properties and scenarios actually captured. In particular, matching container geometry or a finite set of screenshots does not establish that the complete screens were captured or that the applications are visually identical in every detail, state, viewport, or platform.

The Task Board case is accepted only for its explicitly declared bounded interface inventory. Its completeness result applies to that local inventory; it does not establish whole-application or all-facet completeness. The 24-case Phase 6 exit decision validates the declared cross-repository corpus and conformance method, not every possible property of the 15 facets.

This rule remains controlling in Phase 7 and later releases: every new replication scope must independently define and review its required property inventory. Future feature classes require new source-backed cases and must not be treated as captured merely because all existing cases pass.

## 10. Relationship to existing principles

This rule strengthens, rather than replaces:

- explicit scope and coverage;
- evidence and provenance;
- explicit uncertainty and missingness;
- facet-specific property inventories; and
- bounded comparison claims.

Technology independence is the means; faithful reproduction of the declared software scope is the purpose. A format that cannot express the rules necessary for that reproduction is incomplete for that purpose.

</file>

<file path="specification/RULE-CLASSIFICATION.md">
# Rule Classification

**Maturity:** Draft — Software Rules specification 0.3.0.

## 1. Evidence classes

### Runtime rule

A scoped proposition supported by one or more observations collected while the target was executing.

It must state the proposition, target/facet scope, applicability conditions, relevant trigger, claimed response/constraint/transition, supporting evidence links, and limitations. It must not claim behaviour outside examined conditions.

A runtime rule may be inferred from a set of runtime observations, but the inference must be explicit and the observations remain available.

### Source-derived rule

A proposition inferred from source artifacts where runtime observation is absent or insufficient. It is stored separately and must identify the artifact/revision/location, reasoning, assumptions, and whether reachability, deployment, or execution was independently established.

Source declarations alone do not establish runtime behaviour.

### Declared contract

An identified artifact stating intended, required, or permitted behaviour: for example an API description, schema, requirement, policy, configuration declaration, or design token set. Record issuer, artifact/version, scope, and relevant section.

A contract may agree with or conflict with runtime observations. Do not rewrite either record to conceal a mismatch.

## 2. Rule is not observation

Example:
- Scenario: submit a form with an invalid email.
- Execution: one attempt on a specified build/environment.
- Observation: validation message appears and progression is blocked.
- Evidence: DOM/accessibility snapshot, screenshot, and interaction record.
- Rule: under the specified form state and invalid-email condition, submission is blocked and a validation message is exposed.

The observation is limited to that execution. Further inputs, states, roles, and environments may qualify the rule.

## 3. Rule status

| Status | Meaning |
|---|---|
| Proposed | Candidate proposition not yet evaluated against sufficient evidence. |
| Supported | Applicable observations are consistent with it; scope remains bounded by coverage. |
| Qualified | Evidence supports it only after narrowing/refining its conditions or scope. |
| Contradicted | An applicable observation conflicts with it and no justified scope distinction resolves the conflict. |
| Unresolved | Evidence is insufficient, ambiguous, or conflicting. |
| Retired | No longer current for the identified target/version or replaced; preserve history and reason. |

Status is not a probability or numeric confidence score. Interpret it together with the evidence set and coverage. Supported does not mean universally proven.

For source-derived rules, maintain a separate verification state such as unverified, runtime-supported, runtime-contradicted, or superseded. If runtime evidence later supports the proposition, link the observations and runtime rule; do not relabel the original source evidence as runtime evidence.

## 4. Rule identity and relationships

Rule identity represents a proposition and its scope, not one observation. It should account for target/system scope, facet/subject, trigger, applicability conditions, and claimed outcome. The current draft schema constrains serialized identifiers to the documented ID pattern in `schemas/v1/records.schema.json`; semantic identity remains the proposition plus its scope, not merely the serialized ID.

Do not rely only on a hash of serialized content: wording or ordering changes should not automatically erase history. A material proposition change requires a new identity or explicit revision relationship.

The model must express:
- Rule supported/qualified/contradicted by observations.
- Rule derived from source artifacts.
- Rule declared by or aligned with a contract.
- Rule applies to a component, facet, target version, or condition.
- Rule supersedes/is superseded by another rule.
- Observation occurred during an execution and is supported by evidence.
- Observations are correlated when reliable correlation exists.

## 5. Multiple and conflicting observations

- Consistent observations broaden support only across conditions actually covered.
- One reliable counterexample may contradict a universal proposition if the rule applies to that case.
- Apparent conflicts may reflect different builds, actors, permissions, configurations, states, or timing. Record those distinctions.
- If conditions cannot be aligned or evidence cannot be resolved, retain an unresolved/conflicting status.
- Absence of an observation is not evidence that behaviour does not exist.

## 6. Expected outcomes

An expected outcome is a predeclared prediction or requirement from a test oracle, contract, or requirement. An actual outcome is established by runtime observations. Evaluation compares them.

A runtime rule must not be generated solely from an expected outcome. A failed expectation shows a mismatch; it does not prove the implementation follows the expectation.

</file>

<file path="specification/SOURCE-DERIVED-RULES.md">
# Source-Derived Rules

**Maturity:** Draft — Software Rules specification 0.3.0.

## 1. Purpose

Source-derived rules preserve useful findings from source code and other static artifacts when runtime observation cannot establish the relevant fact. They are a fallback evidence class, not a way to label unexecuted declarations as runtime behaviour.

## 2. What qualifies

A source-derived rule is a proposition inferred from source artifacts such as application code, static configuration/deployment manifests, build scripts, feature-flag declarations, migrations/schema declarations, API descriptions, or policy files.

A document that merely states intended behaviour should normally be recorded as a declared contract, not automatically converted into a source-derived rule.

## 3. Required distinction

| Record class | What it establishes |
|---|---|
| Runtime observation | A fact detected while the target executed under recorded conditions. |
| Source-derived inference | A reasoned proposition based on a source artifact; runtime effect is unverified. |
| Declared contract | What an identified artifact says is intended, required, or permitted. |

They may be linked, but their evidence classes must not be merged.

## 4. Minimum record content

A source-derived rule should identify:
- Stable rule ID and proposition.
- Facet and target scope.
- Source artifact type, origin, revision, and immutable identity where possible.
- File/document location, symbol, section, or line range.
- Retrieval time and method.
- Relevant excerpt, digest, or durable reference where permitted.
- Reasoning connecting artifact to proposition.
- Assumptions and unresolved dependencies.
- Whether code path reachability, configuration, build inclusion, deployment, or execution was established; use unknown otherwise.
- Verification state and linked runtime observations/contracts, if any.

## 5. Source does not prove execution

The existence of a function, route, branch, schema, configuration key, or policy does not prove it is included in the deployed build, reachable, enabled, invoked, unoverridden, or effective in the target environment. A source-derived rule must disclose these uncertainties.

## 6. Verification lifecycle

If runtime evidence later supports the proposition, link the observations and corresponding runtime rule while preserving the source-derived record as historical provenance. If runtime evidence contradicts it, preserve the contradiction and update verification state. If the path cannot be inspected, retain source-derived status and document the gap. Source revisions must be tracked.

Do not silently convert the original source-derived record into a runtime rule. Runtime support requires runtime evidence and a traceable relationship.

## 7. Comparison

Source-derived rules may guide scenario selection. They must not count as runtime matches between implementations. A comparison may display them separately as unverified context, never mixed into runtime equivalence results.

</file>

<file path="specification/TERMINOLOGY.md">
# Terminology

**Maturity:** Draft — Software Rules specification 0.3.0.

This vocabulary applies across Software Rules. Facet documents may define narrower terms but must not silently redefine these core meanings.

## System and scope

| Term | Definition |
|---|---|
| Software system | The product or bounded collection of cooperating software elements being captured. |
| System boundary | The declared separation between the target and external actors, services, platforms, or dependencies. |
| Component | An identifiable part of the target, whether logical or physical. It need not correspond to a code module or deployment unit. |
| Facet | A perspective used to organize rules and observations, such as interface, API, persistence, or background processing. A facet is not necessarily a component. |
| Capture | A bounded collection of target identity, scope, scenarios, executions, observations, rules, evidence references, and coverage. |
| Capture target | The particular system instance, build/revision, and environment examined. |

## Rules and claims

| Term | Definition |
|---|---|
| Rule | A normalized, scoped claim describing a relationship between conditions or triggers and an observable response, constraint, state transition, or other outcome. A rule is a claim, not raw evidence. |
| Runtime rule | A rule supported by observations collected while the target was executing. |
| Source-derived rule | A rule inferred from source artifacts without sufficient runtime evidence to establish it. It remains separate from runtime rules. |
| Declared contract | An explicit specification, schema, configuration declaration, policy, or design statement describing intended or permitted behaviour. It does not prove that a running implementation follows it. |
| Rule proposition | The precise assertion made by a rule, including scope, applicability conditions, and claimed outcome. |
| Rule support | Evidence consistent with a rule proposition under the conditions actually observed. |
| Rule contradiction | Evidence conflicting with a rule proposition under conditions where it applies. |
| Rule qualification | A refinement or limitation to a rule's scope established by evidence. |

A rule may be supported by multiple observations, and an observation may support multiple rules. A rule may remain proposed, qualified, contradicted, or unresolved.

## Scenario and execution

| Term | Definition |
|---|---|
| Scenario | A reusable description of a situation to examine: purpose, starting conditions, actions/stimuli, inputs, and observable questions. |
| Scenario execution | One actual attempt to perform a scenario against a particular capture target. Each attempt has its own identity, context, timing, and status. |
| Precondition | A condition required or established before a trigger/action. |
| Trigger | The event or stimulus initiating the behaviour, such as a user action, request, message, timer, or external event. |
| Action | An intentional operation performed by an actor or test driver. |
| Input | Data or a value supplied to the system or action. |
| Execution context | Circumstances relevant to interpreting an execution, including environment, actor/permissions where relevant, configuration, initial state, time, and dependencies. |
| Expected outcome | A prediction or requirement declared before or independently of an execution, with its source identified. |
| Actual outcome | The result established by observations of an execution. It must not be populated from expectation alone. |

A scenario describes what should be attempted. An execution records what was attempted. Observations record what was detected during or as a result.

## Observation and outcome

| Term | Definition |
|---|---|
| Observation | A bounded record of a fact detected about the target during a specific execution or explicitly identified runtime interval, using a stated method and evidence. |
| Observation subject | The system, component, facet, resource, interaction, or state to which an observation refers. |
| Observed value | The value/structure directly recorded before optional normalization. |
| Normalized value | A derived representation produced by a documented procedure for interpretation/comparison; it links to the raw observation. |
| Outcome | A facet-specific result, such as returned output, visible state, state transition, emitted event, side effect, error, or measurement. |
| State snapshot | Relevant state represented at a particular point in time. |
| State change | A difference between identified states, with ordering and observation limits recorded where available. |
| Side effect | An observable consequence beyond the immediate output, such as a persisted write, emitted message, external call, or scheduled job. |
| Observation method | External black-box observation, platform/runtime inspection, or runtime instrumentation. |
| Observation time | The time/interval to which the fact applies, distinct from record storage time. |

An observation is not automatically a rule. It is evidence from a particular execution.

## Evidence and provenance

| Term | Definition |
|---|---|
| Evidence | A retained artifact/record supporting inspection of an observation or claim: response, event, trace, DOM snapshot, accessibility tree, screenshot, state diff, log, or measurement. |
| Provenance | Where a record came from, how it was produced, by whom/what, and how it relates to source artifacts or earlier records. |
| Capture method | The concrete tool, protocol, instrumentation, or procedure used to obtain evidence. |
| Evidence reference | A stable reference to evidence, including type, location/embedded content, integrity metadata where available, and access constraints. |
| Source artifact | Source code, configuration, contract, schema, documentation, or other non-runtime artifact used for inference or interpretation. |
| Runtime evidence | Evidence produced by observing an executing target and linked to that execution. |
| Source evidence | Evidence obtained from a source artifact; it does not become runtime evidence because referenced code is intended to execute. |

## Coverage and uncertainty

| Term | Definition |
|---|---|
| Coverage | Which declared scope, facets, scenarios, conditions, and observable dimensions were examined and to what extent. |
| Capture completeness | Degree to which the declared capture scope was successfully examined and recorded; not a statement that the software itself is complete. |
| Not observed | The capture did not record the fact. This does not establish whether it occurred or exists. |
| Unknown | Available information is insufficient to determine the value/state. |
| Unavailable | The fact could not be obtained with available access, method, or environment. |
| Not applicable | The dimension does not apply to the explicitly stated subject/scope. |
| Conflicting | Relevant records disagree and the conflict is unresolved. |
| Inferred | A conclusion derived from other information rather than directly observed. |
| Verification state | A label describing evidential status, distinct from a numeric confidence score. |

These states are not interchangeable. In particular, not observed, unknown, unavailable, and not applicable must remain distinguishable.

## Comparison

| Term | Definition |
|---|---|
| Comparison scope | Aligned captures, facets, scenarios, conditions, and observable dimensions included in a comparison. |
| Canonicalization | A documented transformation into a stable representation for comparison. |
| Equivalence claim | A statement that captures agree within a stated scope/tolerance; it does not imply universal equivalence. |
| Difference | A disagreement, omission, addition, conflict, or inability to compare aligned records. |
| Conformance | Satisfaction of explicit specification requirements under a defined procedure. |

## Usage rules

1. Use scenario for the reusable description and scenario execution for one actual attempt.
2. Use observation for a detected fact and rule for a scoped claim supported or challenged by observations.
3. Use actual outcome only for what evidence establishes.
4. Use runtime only when the target was executing and evidence is linked to that execution.
5. Use source-derived for inferences based on source artifacts without sufficient runtime evidence.
6. Use declared contract for intended/specified behaviour, not actual implementation behaviour.
7. Never infer completeness or absence from missing observations.

</file>

<file path="specification/SCHEMA-DESIGN.md">
# Machine-Readable Schema Design

**Maturity:** Draft — Software Rules specification 0.3.0; machine-readable schema version 0.2.0  
**Dialect:** JSON Schema Draft 2020-12  
**Scope:** Serialized record structure and validation boundaries for schema line v1.

## 1. Design approach

The schemas formalize the accepted common conceptual envelope while retaining typed facet payloads. The capture is the serialization root; common records are defined separately and facet payloads have one schema per facet. Schema identifiers use versioned URNs so identifiers do not depend on a mutable branch URL.

## 2. Record model

A capture contains target identity, declared scope, collector metadata, coverage, a replication-scope property inventory and completeness assessment, and collections of scenarios, executions, observations, runtime rules, source-derived rules, declared contracts, and evidence artifacts.

- Scenario definitions describe reusable examination intent and expected outcomes.
- Executions describe individual attempts and actual execution context.
- Observations record bounded findings from execution or an explicitly scoped runtime interval.
- Runtime rules are propositions linked to runtime observation IDs.
- Source-derived rules remain separate and require source-artifact evidence references and verification state.
- Declared contracts identify declarations without treating them as runtime facts.
- Evidence artifacts identify runtime evidence, source artifacts, contracts, or supporting context.

## 3. Runtime observation requirements

Every runtime observation requires a method class and concrete procedure, a typed facet payload, and one or more evidence references. It must be associated with an execution or an explicitly identified runtime interval. JSON Schema enforces method class, payload facet, and minimum evidence-reference cardinality. Cross-record existence and execution/target consistency require a separate validator.

## 4. Missingness

A field whose value may be unknown is represented as a field-state object with a state discriminator and an optional value. States include observed, not-observed, unknown, unavailable, not-applicable, redacted, conflicting, and partial. Ordinary optional properties are omitted when not captured; they are not set to null by convention. A facet's actual domain value may itself be null only when that null was observed and the facet meaning permits it.

## 5. Provenance

Runtime observations point to evidence artifacts whose class is runtime. Source-derived rules point to source evidence artifacts and cannot satisfy runtime observation requirements. Declared contracts have their own record type. The schemas structurally distinguish these records; semantic cross-reference checks are required to verify that an evidence reference points to an artifact of the appropriate class.

## 6. Facet payloads

Each facet payload has a fixed `facet` discriminator and facet-specific `kind` discriminator. The schema lists typed dimensions from the corresponding Phase 3 facet specification. Partial payloads are permitted because actual capture coverage can be incomplete; the capture must disclose that incompleteness through coverage and limitations. Additional unrecognized fields are not allowed at the facet root; experimental data may be placed under `extensions`.

## 7. Replication-scope inventory

The capture schema requires a `replicationScope` object. It identifies the scope, included facets, and an explicit property inventory. Each inventory item identifies a facet, subject, dimension, required/optional status, capture state, and (for captured/partial items) observation and evidence references. Unresolved required items prevent a `complete` assessment. Optional exclusions require an explicit reason.

The comparison report separately records the completeness status of the reference and implementation captures and a combined result. `agreement-within-observed-scope` is not a faithful-replication claim. The cross-record integrity validator checks inventory IDs, facet declarations, evidence/observation links, and completeness-status consistency. It cannot establish that the inventory itself is exhaustive; that remains a scope-review and facet-analysis responsibility.

## 8. Compatibility and extension policy

This is an initial draft schema line. No backward-compatibility guarantee is made before a stable release. Unknown core properties fail validation to prevent silent misspellings and semantic drift. Explicit `extensions` objects are available for non-core data. Consumers that preserve captures should retain extension values when reading and writing. Any change to required structure or interpretation must be assessed under the repository versioning policy.

## 9. Validation boundary

JSON Schema validates syntax, local structure, enumerations, primitive types, and local cardinality. It does not validate:
- Existence or type correctness of cross-record references.
- Whether an observation actually occurred.
- Whether evidence is genuine, complete, or unaltered.
- Whether a declared contract was issued by the named issuer.
- Whether a source-derived inference is logically sound.
- Whether coverage is truthful.
- Whether two captures match.

Those require conformance procedures and comparison semantics beyond this phase.

## 10. Comparison report

The v1 comparison-report schema defines report identity, capture references, declared scope, a versioned normalization profile, record alignments, per-dimension results, coverage, and a bounded conclusion. Its structure is defined in Phase 5 comparison documents. JSON Schema validates local shape and selected conditional constraints; it does not resolve capture/observation references, verify alignment quality, run normalization, or calculate comparison outcomes.

</file>

<file path="specification/VERSIONING.md">
# Specification Maturity and Versioning

**Status:** Accepted project-governance policy  
**Policy version:** 0.2.0  
**Last updated:** 2026-11-27

This document defines how the maturity and versions of Software Rules documents and machine-readable formats are identified. It does not define the eventual runtime capture schema.

## 1. Maturity labels

Every substantial specification document and schema must state its maturity.

| Label | Meaning | Normative use |
|---|---|---|
| **Exploratory** | Research notes, candidate ideas, or incomplete investigations. | Not normative; do not implement as a requirement. |
| **Draft** | A proposed design with known gaps or unresolved questions. | Provisional; implementations may change. |
| **In Review** | A draft undergoing structured review against requirements, examples, and other facets. | Not final; review feedback may change it. |
| **Stable** | Reviewed and approved for the identified specification version. | Normative for that version. |
| **Deprecated** | Previously supported material retained for migration guidance. | Avoid for new implementations; follow stated replacement guidance. |
| **Retired** | No longer maintained or part of the current specification. | Informational only; retained for historical reference where useful. |

A document's maturity is independent of its version number. A document can have a version and still be Draft.

## 2. Versioning model

Software Rules uses separate version identifiers for:
- The overall specification release.
- Machine-readable schema releases.
- Individual facet specifications when independently versioned.

Do not assume these versions are identical. In the 0.3.0 draft, captures identify schema version 0.2.0; the overall specification version is recorded in release provenance, not yet as a required capture field. Adding an explicit `specificationVersion` to captures is a tracked pre-1.0 compatibility task.

### 2.1 Version format

Use MAJOR.MINOR.PATCH numeric versions.

- **MAJOR** — incompatible changes to normative meaning, required structure, or interpretation.
- **MINOR** — backward-compatible additions or clarifications that do not invalidate conforming existing captures.
- **PATCH** — backward-compatible corrections, editorial fixes, or tightened explanations that do not change intended meaning.

Before the first stable 1.0.0 release, use 0.y.z:
- 0.y.0 may introduce or change draft design in ways that are not yet stable.
- 0.y.z may correct or clarify the current draft without claiming stability.

A 0.x format is not promised to be backward compatible unless a specific document explicitly says otherwise.

### 2.2 Compatibility

Every released version must document:
- Which schema versions it uses.
- Whether older captures remain valid.
- Whether a migration is required.
- Whether a change affects parsing, validation, interpretation, or comparison.
- Any known lossy conversions.

Do not silently reinterpret an older capture under new semantics. Preserve its declared version and use an explicit migration or compatibility rule.

### 2.3 Schema identifiers

Schema files must carry an explicit schema identifier and version. Use versioned directories such as schemas/v1/ for a stable major schema line. Draft schema work must be clearly labelled and must not be mistaken for a released stable schema.

The draft schema identifier namespace is `urn:software-rules:schema:v1:`. These URNs are identifiers, not retrieval URLs. The `schemas/v1/` directory reserves the intended major compatibility family; the current pre-release schema version is `0.2.0`. For this 0.3.0 draft, the repository's versioned `releases/0.3.0-draft/` snapshot and release audit are the publication record. A Git tag/GitHub Release object is a separate publication action and is not implied by that snapshot.

## 3. Normative language

When a specification uses the terms MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, or MAY, interpret them in their ordinary standards-writing sense:

- MUST / MUST NOT: absolute requirement or prohibition for conformance.
- SHOULD / SHOULD NOT: recommended; departures require a documented reason.
- MAY: optional.

Use normative terms only when the requirement is sufficiently defined and testable. Draft documents must identify unresolved normative proposals.

## 4. Change control

- Record consequential design choices in [DESIGN-DECISIONS.md](../research/DESIGN-DECISIONS.md).
- Record meaningful specification, schema, example, and structure changes in [CHANGELOG.md](../CHANGELOG.md).
- Track work and review status in [TRACKER.md](../TRACKER.md).
- Do not edit a released version in place. Make corrections in a later version and preserve the historical release.
- A change that affects compatibility must state its migration impact.

## 5. Current project status

The current overall specification release is `0.3.0` (Draft). The machine-readable schema set is `0.2.0` (Draft) in the reserved `v1` compatibility family. These are separate versions; neither is a stable 1.0.0 release, and no backward-compatibility guarantee is made. Schema/fixture validation and cross-record integrity checks are implemented and run in CI. The capture format does not yet carry a separate `specificationVersion` field; consumers must retain the release version as external provenance until that field is introduced.


## 6. Stable 1.0.0 readiness criteria

A stable 1.0.0 release MUST NOT be issued until all of the following are reviewed and approved:
- Normative documents have no unresolved contradictions or phase-status references that misstate completed work.
- Every normative MUST/SHOULD has a defined scope and a conformance interpretation.
- The capture records identify both schema and specification versions, or a formally accepted alternative provides unambiguous version provenance.
- Schema compatibility, extension preservation, migration, and deprecation behaviour are tested and documented.
- The Replication Completeness Rule is represented in schemas, integrity checks, comparison reporting, and human scope review; automation is not misrepresented as proving inventory exhaustiveness.
- Positive and negative fixtures, cross-record tests, and independent conformance cases pass on the release candidate.
- At least one independent implementer has reviewed the format and reproduced a declared scope without relying on the reference implementation for the tested rules.
- Known limitations, evidence-retention arrangements, maintenance ownership, and release procedures are published.

A passing CI workflow is necessary evidence for the tested checks, not a substitute for these review criteria.

</file>

<file path="facets/README.md">
# Facet Catalogue

**Maturity:** Draft — Software Rules specification 0.3.0.

A facet is an observation perspective, not necessarily a code module, deployment, database, or team boundary. A real operation may produce linked observations in several facets.

## Accepted facet set for the current specification draft

| Facet | Primary concern | Specification |
|---|---|---|
| Interface | Rendered UI hierarchy, resolved presentation, geometry, accessibility, assets, and visible UI state | [interface](interface/README.md) |
| Behaviour | Triggered reactions, transitions, outputs, and side effects | [behaviour](behavior/README.md) |
| Business rules | Domain decisions, constraints, calculations, and policies | [business rules](business-rules/README.md) |
| Data | Runtime data structures, values, validation, and transformations | [data](data/README.md) |
| Persistence | Durable state, transactions, consistency, and lifecycle | [persistence](persistence/README.md) |
| API | Synchronous request/response exchanges | [API](api/README.md) |
| Messaging | Asynchronous message/event delivery and processing | [messaging](messaging/README.md) |
| Identity and authentication | Principal establishment and session/credential lifecycle | [identity and authentication](identity-authentication/README.md) |
| Authorization and permissions | Runtime access decisions and enforcement | [authorization and permissions](authorization-permissions/README.md) |
| Security controls | Security mechanisms and outcomes under authorized tests | [security controls](security-controls/README.md) |
| Background processing | Deferred, scheduled, queued, and worker execution | [background processing](background-processing/README.md) |
| Errors and recovery | Failure, retry, fallback, compensation, and recovery | [errors and recovery](errors-recovery/README.md) |
| Integrations | Relationships and runtime interactions with external systems | [integrations](integrations/README.md) |
| Configuration | Effective runtime configuration and changes | [configuration](configuration/README.md) |
| Performance and resource behaviour | Measured latency, throughput, resource use, and workload behaviour | [performance and resource behaviour](performance-resource-behaviour/README.md) |

## Boundary rules

1. Classify by the primary question being answered, not by the code location that produced the result.
2. Keep transport details in API or Messaging; link to Integrations when the external-system relationship is relevant.
3. Keep principal establishment in Identity/Authentication; keep permission decisions in Authorization.
4. Keep domain eligibility/calculation in Business Rules; keep access permission in Authorization.
5. Keep runtime data shape/value in Data; keep durable transaction/lifecycle in Persistence.
6. Keep queued message delivery in Messaging; keep worker/job lifecycle in Background Processing.
7. Keep the failure/recovery lifecycle in Errors and Recovery while retaining the originating facet's detailed observation.
8. Treat configuration as a condition/source of behaviour, not as a replacement for the facet in which the effect is observed.
9. Treat performance measurements as measurements of a defined operation/workload, linked to the facet being measured.
10. A single execution can have observations in multiple facets. Do not force mutually dependent facts into one facet.

## Status and limits

This catalogue accepts the 15 facets as the working specification taxonomy for Phase 3. It does not claim that every system uses every facet, that facets are mutually exclusive, or that a facet corresponds to one implementation component. New facets or boundary changes require a documented decision and examples. Phase 4 will formalize payload schemas; Phase 5 will define cross-capture matching and comparison.

</file>

<file path="facets/FACET-BOUNDARIES.md">
# Facet Boundary and Taxonomy Decision

**Maturity:** Draft — Software Rules specification 0.3.0.

## 1. Classification model

The 15 facets are observation perspectives. They are deliberately not a decomposition of source code or architecture. Classify each fact according to the question it answers and preserve links to related facts.

## 2. Boundary matrix

| Question | Primary facet |
|---|---|
| What is rendered and exposed to users/assistive technology? | Interface |
| What happened after a trigger? | Behaviour |
| Why was a domain decision/calculation made, and what outcome resulted? | Business Rules |
| What data structure/value/validation/transformation was observed? | Data |
| What was read/written durably, and what transaction/consistency result occurred? | Persistence |
| What synchronous request/response exchange occurred? | API |
| What asynchronous message was published/delivered/acknowledged? | Messaging |
| Which principal/session/identity was established? | Identity and Authentication |
| Was an action permitted for a principal/resource? | Authorization and Permissions |
| Did a security control detect, prevent, limit, or contain a defined threat/test? | Security Controls |
| What happened to a deferred/scheduled/worker job? | Background Processing |
| What failure/retry/fallback/compensation/recovery occurred? | Errors and Recovery |
| How did the target interact with an external provider/system? | Integrations |
| Which effective runtime setting conditioned behaviour? | Configuration |
| What measured performance/resource result occurred under a workload? | Performance and Resource Behaviour |

## 3. Overlap handling

Facets are allowed to overlap in the same real-world operation, but an individual observation should have a clear primary subject and purpose. Related facts are linked rather than duplicated as unstructured prose.

Example: a user submits a payment:
- Interface: button state and visible confirmation.
- Behaviour: submit trigger and state transition.
- API: synchronous request/response.
- Integrations: payment provider interaction.
- Business Rules: payment eligibility or fee calculation.
- Persistence: committed payment record.
- Background Processing: deferred settlement task.
- Errors and Recovery: declined/timeout/retry outcome.
- Performance: measured end-to-end latency under a defined workload.

Not every operation requires all these observations. Only record what is actually observed.

## 4. Deliberate separations

- **Business Rules vs Authorization:** domain eligibility is not access permission. A customer may be authenticated and authorized to submit an order but fail a business eligibility rule.
- **Identity vs Authorization:** authentication establishes or asserts a principal; authorization decides what that principal may do.
- **API vs Messaging:** request/response completion differs from asynchronous delivery and acknowledgement.
- **Messaging vs Background Processing:** message transport/delivery differs from the lifecycle of work performed by a consumer.
- **Data vs Persistence:** a runtime object/value does not prove durable storage; a database record does not fully describe the API/UI representation.
- **Behaviour vs Errors and Recovery:** behaviour records the intended/observed transition; the error facet captures failure and recovery semantics with a link to the originating operation.
- **Integrations vs API/Messaging:** integration identifies the external dependency relationship; API/Messaging capture protocol-level exchange.
- **Configuration vs affected facet:** a configuration value is a condition; the resulting effect is captured in its primary facet.
- **Performance vs measured operation:** measurements annotate a workload/operation and link to its facet rather than duplicating the full operation payload.

## 5. Taxonomy status

For this draft, accept the 15 facets as the working normative catalogue for subsequent specification work. They are not necessarily mutually exclusive, exhaustive for every future domain, or present in every target. A future change must document evidence, migration impact, and a revised boundary example.

## 6. Validation examples

The facet README files each include a conceptual scenario, observation dimensions, evidence expectations, limitations, and cross-facet links. The examples are illustrative model tests, not empirical captures from a real software target. The accepted empirical cross-stack evidence and its limits are recorded in the Phase 6 exit audit; future facet/property expansions require new cases.

</file>

<file path="facets/interface/README.md">
# Interface Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `interface`  
**Purpose:** Capture the observable structure and presentation of a running user interface so independent implementations can be compared without depending on the original UI framework.

## 1. Boundary

The interface facet covers what a human or assistive technology can perceive or inspect at the UI boundary:
- Rendered hierarchy and node identity/relationships.
- Resolved visual properties and layout geometry.
- Positioning, clipping, visibility, transforms, and stacking.
- Text and other rendered content.
- Accessibility semantics and exposed interaction affordances.
- UI assets and their resolved references.
- Current UI state and the visible result of a state change.
- Viewport, device, platform, and rendering context.

It does not define the business meaning of an action, domain policy, durable storage, API exchange, or authorization decision. Those belong to their own facets and may be linked to interface observations.

A web DOM is one platform-specific observation source, not the definition of the facet. Native interfaces require equivalent platform inspection, such as a native view hierarchy and accessibility tree. Where a platform has no inspectable tree, record the available black-box evidence and its limitations.

## 2. Required capture context

Record target/build, platform and OS version, application/browser and version, viewport/window dimensions, device scale factor or density, orientation, locale, timezone when it affects rendering, color scheme, reduced-motion setting, zoom/text scaling, input modality, font availability, relevant user/permission state, route/screen, initial state, and capture timing/readiness condition. Mark unknown or unavailable values explicitly.

For responsive interfaces, viewport dimensions and relevant device configuration are part of the comparison conditions, not incidental metadata.

## 3. Observable dimensions

| Dimension | Required information |
|---|---|
| Hierarchy | Node/element identity within capture, node type, parent/child and sibling order, shadow/embedded boundaries where inspectable |
| Attributes/state | Relevant attributes, properties, form values, selected/checked/disabled/expanded/focused state, platform equivalents |
| Content | Rendered text, accessible name/description, content type, truncation/overflow evidence; sensitive values may be redacted |
| Computed presentation | Resolved/computed properties after cascade, inheritance, variables, defaults, and layout resolution; include property names, values, units, and source/inspection method |
| Geometry | Bounding rectangle, coordinate space, dimensions, box model where available, scroll offsets, viewport relation |
| Positioning | Position mode, containing block/context where inspectable, offsets, transforms, clipping and overflow |
| Layering | Stacking-context membership, z-order/paint order where obtainable, overlays, modal/top-layer state; do not treat a raw z-index number as a complete global order |
| Visibility | Rendered/visible state, occlusion if measured, display/visibility/opacity, viewport intersection, clipping; distinguish hidden from not inspected |
| Accessibility | Role, accessible name/description, states/properties, relationships, focus order, keyboard affordances, live-region semantics |
| Interaction affordances | Exposed action type, enabled state, target, focusability, hit region if measurable; actual action outcome links to Behaviour |
| Assets | Resolved image/font/icon/media reference, intrinsic dimensions, rendered dimensions, format, source/variant where observable, loading/failure state |
| Rendering evidence | Screenshot/video/frame reference, capture dimensions, timestamp, and correspondence to structured snapshot |
| UI state | Route/screen, active tab, open menu/dialog, validation state, loading/empty/error state, selection and other visible state |

Do not assume a CSS property has the same meaning on native platforms. Facet payloads may use platform-specific property groups while retaining shared semantic concepts.

## 4. Resolution requirements

The primary representation is the value resolved by the running platform at capture time, not merely the authored stylesheet or component declaration. Preserve:
- Raw platform-reported value and unit.
- Normalized value only when a documented normalization is possible.
- Property/source method (for example computed style, layout API, native inspector).
- Coordinate system and measurement precision.
- Browser/engine/platform version and relevant rendering configuration.

Do not substitute declared CSS, design tokens, source constants, or framework props for computed runtime values. Such declarations may be linked as source/contract evidence, separately classified.

For web captures, distinguish computed values from used/actual layout measurements where the platform APIs expose both. Record the exact API/method rather than calling all values “computed style”.

## 5. Node identity and hierarchy

Node identifiers need only be stable within a defined snapshot/session unless a stronger identity mechanism is demonstrated. Record the identity scope and matching hints separately (stable application key, accessibility identifier, selector/path, native resource ID). Do not assume generated DOM IDs or memory addresses are stable across runs.

Preserve parent-child structure and order. If a node cannot be inspected, record the gap and its cause; do not silently omit it from a claim of complete hierarchy capture. For virtualized lists, record the rendered window and virtualization limitations.

## 6. Geometry and layering

Every geometry value identifies its coordinate space (viewport, document, screen, window, local parent, or platform-specific space), origin, units, precision, and capture time. Record scroll offsets and transforms needed to interpret positions. Geometry from different coordinate spaces must not be compared directly.

Layering is more than numeric z-index. Record stacking contexts/roots and paint-order evidence where available, including fixed/sticky positioning, modal/top-layer behavior, native elevation, and overlays. If exact paint order cannot be established, state that limitation.

## 7. Accessibility

Capture the platform-exposed accessibility tree independently of visual hierarchy when they differ. Record role, name, description, states, properties, relationships, focusability, focus order, and relevant actions. An accessibility tree does not prove visual appearance; a screenshot does not prove accessible semantics.

## 8. Assets

Capture resolved asset identity rather than only a source path where possible. Record asset URL/resource identifier, final resolved URL or platform resource, format, intrinsic and rendered dimensions, object-fit/content mode, crop/position, font family/weight/style as resolved, load status, and evidence. Respect access controls and avoid copying proprietary asset bytes unless authorized.

## 9. Scenario and state coverage

A capture plan should cover relevant routes/screens, viewport classes, orientation, responsive breakpoints, interaction states, focus/hover/pressed/disabled states, dialogs/menus, loading/empty/error/success states, scrolling, dynamic content, and user/permission variations. Do not claim full interface coverage from one screenshot or one DOM snapshot.

## 10. Observation payload concept

A facet observation may contain:
- Snapshot identity and capture time.
- Platform and viewport context.
- Root(s) and ordered node records.
- Node identity, parent, order, type, attributes/state/content.
- Resolved style/property map.
- Geometry and coordinate metadata.
- Positioning, clipping, visibility, and layering data.
- Accessibility record or linked accessibility snapshot.
- Asset references and loading state.
- UI state and rendering evidence references.
- Completeness, exclusions, redactions, and inspection limitations.

This is a conceptual payload inventory. The current draft JSON Schema mapping is maintained in `schemas/v1/facets/interface.schema.json`; platform-specific adapters and completeness of an individual inventory remain scope-dependent.

## 11. Evidence and limitations

Preferred evidence includes structured DOM/native hierarchy snapshots, platform-reported computed/resolved properties, layout geometry, accessibility snapshots, asset resolution records, and screenshots/video frames for visual corroboration. Record tool/API and version, collection timing, permissions, sampling, and known observer effects.

Screenshots are useful evidence but insufficient as the sole representation: they do not reliably expose hierarchy, exact values, accessibility semantics, hidden states, or responsive constraints. Conversely, structured snapshots may not reproduce anti-aliasing, font rasterization, animation, or compositor output exactly.

## 12. Cross-facet links

- Interface → Behaviour: action/trigger and resulting UI transition.
- Interface → Business rules: displayed decision/validation result, without inferring the underlying rule solely from appearance.
- Interface → Data: displayed values and formatting, linked to data observations when established.
- Interface → Identity/Authorization: identity state and access-dependent affordances; do not infer authorization solely from a hidden/disabled control.
- Interface → API/Integrations: network activity only when separately observed.
- Interface → Errors and recovery: visible error presentation linked to the underlying failure where known.

## 13. Worked conceptual example

**Scenario:** Open a product listing at a 1280 × 800 CSS-pixel viewport after the page reaches its defined ready condition.

**Execution:** One navigation against a named build, browser/OS version, locale, and user state.

**Observations:** Capture the rendered node tree and parent/child order; resolved typography, colors, spacing and layout properties; element rectangles in viewport CSS pixels; scroll position; stacking contexts and overlay state; accessibility tree; resolved image/font assets; screenshot.

**Rule proposition:** Under the specified build, route, viewport, and state, the listing exposes the captured hierarchy, resolved presentation, geometry, and accessibility semantics.

**Limitations:** This one execution does not establish mobile layout, other browsers, hover/focus states, later asynchronous content, or all products. This example is illustrative, not a capture from a real target.

## 14. Research mappings

The facet should reuse DOM/CSSOM and WebDriver concepts for web inspection, WAI-ARIA for accessibility semantics, and platform accessibility/UI inspection APIs for native interfaces. These are observation sources and domain standards, not a complete cross-platform Software Rules payload. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

</file>

<file path="facets/behavior/README.md">
# Behaviour Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `behavior`

## 1. Purpose and boundary

Cross-facet observable reactions to triggers: preconditions, actions/events, state transitions, outputs, and side effects. Do not encode domain policy as generic behaviour; link to Business Rules. Do not duplicate transport-specific details owned by API or Messaging.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **triggered operation**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Trigger or stimulus.
- Preconditions.
- Actor/context.
- Ordered action/event sequence.
- Before/after state references.
- Transition(s).
- Observable outputs.
- Emitted events.
- Side-effect references.
- Timing/order.
- Termination/result.
- uncertainty.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Interface for rendered state; Business Rules for decision criteria; Data/Persistence for values and durable effects; API/Messaging for transport; Errors and Recovery for failures.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Submit a valid form from the ready state; observe that the UI transitions to a confirmation state and a confirmation event is emitted. This example is illustrative, not empirical.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/business-rules/README.md">
# Business Rules Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `business-rules`

## 1. Purpose and boundary

Domain-level decisions, constraints, eligibility, calculations, policies, and derived outcomes that affect system behaviour. Capture the rule as executed/observed; source policy documents and declared requirements remain separate contract/source evidence. Exclude generic UI validation mechanics and access-control enforcement mechanics.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **domain decision**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Decision subject.
- Inputs and their provenance.
- Applicable conditions.
- Rule/decision identifier if exposed.
- Evaluated branch/criteria where observable.
- Output/decision.
- Calculation operands and result.
- Units/precision/rounding.
- Effective period.
- Actor/context.
- evidence. Unknown internal criteria must remain unknown.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Behaviour for transitions; Data for input/output shapes; API for exposed decision results; Authorization for access policy; Configuration for runtime parameters.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

A running pricing flow receives a qualifying basket and returns a discount amount; capture inputs, returned amount, currency, and conditions. Do not infer the discount formula from one output. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/data/README.md">
# Data Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `data`

## 1. Purpose and boundary

Runtime data structures and values as exposed at system boundaries or through authorized runtime inspection: fields, types, nullability, relationships, validation, transformations, and serialization. Excludes durable lifecycle/transaction guarantees (Persistence) and endpoint transport envelope (API).

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **data value or structure**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Data subject/schema identity.
- Field path.
- Observed value/type.
- Null/missing distinction.
- Units/format.
- Relationships/references.
- Constraints evidenced by execution.
- Transformation steps.
- Validation result.
- Serialization representation.
- Source/target context.
- Redaction and completeness.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to API for wire exchange; Persistence for durable stored state; Business Rules for computed values; Interface for rendered representation.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Observe a running endpoint return an order object with an identifier, item array, currency, and total; record actual fields/types/values without assuming the storage schema. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/persistence/README.md">
# Persistence Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `persistence`

## 1. Purpose and boundary

Durable or transactionally managed state and its lifecycle as observed through authorized runtime interaction/inspection: reads, writes, commits, rollbacks, consistency, ordering, and retention/deletion. Excludes transient in-memory state unless its persistence boundary is specifically under test.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **state operation / transaction**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Store/resource identity.
- Operation (read/write/update/delete).
- Key/selector.
- Before/after state.
- Transaction boundary.
- Commit/rollback result.
- Consistency/visibility observation.
- Ordering.
- Durability test interval.
- Concurrency context.
- Retention/expiry.
- evidence access method.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Data for shape; Behaviour for initiating action; API for request; Messaging/Background Processing for asynchronous writes; Errors and Recovery for rollback/retry.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Create an order through the running system, then read it through an independent authorized path after the request completes; record matching persisted state and observation timing. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/api/README.md">
# API Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `api`

## 1. Purpose and boundary

Synchronous request/response interfaces and actual runtime exchanges across a service boundary, including protocol semantics, request/response representation, status, headers, timing, and observed side effects. Excludes asynchronous message channels and internal domain logic.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **request/response exchange**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Protocol and version.
- Endpoint/operation identity.
- Method.
- Target.
- Request headers/query/path/body.
- Auth context (redacted).
- Response status/headers/body.
- Content types.
- Timing boundaries/units.
- Correlation IDs.
- Retries/redirects.
- Transport errors.
- linked side-effect observations.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Identity/Authentication and Authorization for access context; Data for payload shape; Business Rules for decision result; Persistence for durable effect; Integrations for downstream calls.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Send a specified GET request to a running endpoint and record exact request, status, relevant headers, body, timing boundary, build/environment, and any separately observed state effect. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/messaging/README.md">
# Messaging Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `messaging`

## 1. Purpose and boundary

Asynchronous message/event channels and delivery/processing behaviour: publish, broker/transport acceptance, routing, subscription, delivery, acknowledgement, ordering, duplication, dead-lettering, and consumer processing. Excludes synchronous API request/response.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **message lifecycle event**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Channel/topic/queue identity.
- Message ID/correlation/causation.
- Envelope and payload.
- Producer/consumer identity.
- Publish/accept time.
- Delivery attempts.
- Ordering/partition.
- Acknowledgement.
- Retry/redelivery.
- Dead-letter result.
- Processing outcome.
- broker/consumer context.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to API for synchronous initiation; Background Processing for consumer jobs; Data/Persistence for effects; Errors and Recovery for retries/dead letters.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Publish a named event and observe broker acceptance, consumer receipt, acknowledgement, and processing result; do not infer exactly-once delivery from a single successful run. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/identity-authentication/README.md">
# Identity and Authentication Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `identity-authentication`

## 1. Purpose and boundary

Establishing, asserting, and managing the identity context of a principal: credential/session/token exchange, login/logout, federation, identity claims, expiry, refresh, and authentication outcomes. Excludes permission decisions after identity is established.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **authentication event**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Principal reference (privacy-safe).
- Authentication mechanism/protocol.
- Credential type (never secret value).
- Issuer/audience where relevant.
- Session/token lifecycle metadata.
- Challenge.
- Success/failure/step-up outcome.
- Claims actually exposed.
- Expiry/refresh/revocation.
- evidence/redaction.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Authorization for permissions applied to principal; Security Controls for protective mechanisms; Interface for login presentation; API for authentication exchange.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Attempt login with a designated test account and record challenge, outcome, session establishment, and safe claims metadata; never retain the password or live token. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/authorization-permissions/README.md">
# Authorization and Permissions Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `authorization-permissions`

## 1. Purpose and boundary

Runtime decisions about whether an identified/authenticated principal or service may perform an operation on a resource. Covers roles, permissions, capabilities, policy evaluation outcomes, and enforcement. Excludes proving who the principal is (Identity/Authentication).

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **access decision**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Principal identity reference.
- Authentication context reference.
- Action.
- Resource.
- Environment/context attributes.
- Policy/role/capability evidence where exposed.
- Decision (permit/deny/indeterminate).
- Enforcement point.
- Response/side effect.
- reason/evidence when available.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Identity/Authentication for principal establishment; Security Controls for enforcement safeguards; API/Interface for observed denial; Business Rules only when domain eligibility is distinct from access permission.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Use two test principals against the same protected operation and record permit/deny outcomes with identical resource/action context; do not infer complete role policy from two cases. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/security-controls/README.md">
# Security Controls Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `security-controls`

## 1. Purpose and boundary

Security-relevant controls and outcomes observed during authorized testing: protections, detection, containment, secrets handling, transport/security configuration, rate limiting, audit effects, and resilience against defined threats. Excludes general authorization policy decisions, which belong to Authorization.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **security control event/outcome**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Threat/test objective.
- Authorized test scope.
- Control under examination.
- Attack/stimulus class.
- Environment and configuration.
- Observed detection/block/allow outcome.
- Control response.
- Telemetry/audit evidence.
- Exposure/impact observed.
- safety constraints.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Identity/Authentication, Authorization, API, Messaging, Integrations, Errors/Recovery, and Configuration as relevant. Never record secrets in evidence.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Perform an authorized rate-limit test with a defined request schedule and record response thresholds, status outcomes, and telemetry available; do not extrapolate to all traffic patterns. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/background-processing/README.md">
# Background Processing Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `background-processing`

## 1. Purpose and boundary

Work executed outside the initiating synchronous interaction: scheduled tasks, queues, workers, deferred jobs, batch operations, and asynchronous lifecycle. Excludes message transport itself (Messaging) and synchronous request handling (API).

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **job lifecycle**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Job/task identity.
- Trigger/source.
- Schedule/time basis.
- Enqueue/acceptance.
- Worker identity/version.
- Lifecycle states.
- Attempt count.
- Start/end.
- Inputs/reference.
- Output.
- Side effects.
- Timeout/cancellation.
- Retry/backoff.
- Terminal result.
- correlation to initiating operation.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to Messaging for queue delivery; Persistence for durable job state/results; API/Behaviour for initiation; Errors and Recovery for retries/failure.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Trigger a report-generation task and observe enqueue, start, completion, output artifact, and any retry. A single completion does not establish scheduling guarantees. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/errors-recovery/README.md">
# Errors and Recovery Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `errors-recovery`

## 1. Purpose and boundary

Failures and non-success outcomes across facets, including validation rejection, exceptions exposed at boundaries, timeouts, retries, fallback, compensation, recovery, and terminal failure. This facet cross-cuts other facets but records the failure/recovery lifecycle rather than duplicating their full payloads.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **failure or recovery event**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Failure trigger/context.
- Failing operation reference.
- Error category/code/message as exposed.
- Origin if established.
- Propagation boundary.
- Retry/fallback/compensation action.
- Recovery state.
- Terminal outcome.
- Timing.
- Impact.
- evidence. Distinguish expected validation rejection from unexpected fault.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to the originating facet (API, Persistence, Messaging, etc.), Behaviour for transitions, Security Controls for protective response, and Interface for user-visible error.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Submit malformed input to a running API and record the actual error response; then observe whether state remains unchanged or is compensated. Do not assume rollback without inspecting state. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/integrations/README.md">
# Integrations Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `integrations`

## 1. Purpose and boundary

Runtime interactions between the target and external systems/providers, including calls, callbacks, synchronization, external authentication, and observed dependency outcomes. Use API or Messaging for protocol-level details and link those records; this facet captures the external-system relationship and integration semantics.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **external interaction**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- External system/provider identity.
- Boundary.
- Direction.
- Operation.
- Protocol reference.
- Request/response or message references.
- Credentials context (redacted).
- Timeout/retry/circuit-breaker behaviour.
- Mapping/transformation.
- Dependency outcome.
- correlation.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to API/Messaging for transport detail; Background Processing for deferred integration; Data for mapping; Security Controls for trust boundary; Errors/Recovery for dependency failures.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Trigger an action that causes a payment-provider interaction and record the external request/response references, correlation, timeout/retry behaviour, and local outcome. Do not infer provider internals. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/configuration/README.md">
# Configuration Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `configuration`

## 1. Purpose and boundary

Effective configuration values and changes that influence a running target, including environment, feature flags, runtime parameters, locale, limits, and dynamically reloaded settings. Captures effective runtime state, not merely checked-in declarations. Secrets must be redacted.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **effective configuration state/change**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Configuration key/semantic identity.
- Effective value or redacted marker.
- Type/unit.
- Source/origin if exposed.
- Scope/precedence.
- Activation time.
- Mutability/reload behaviour.
- Target/build/environment.
- observed behavioural effect link.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to every facet whose behaviour it conditions; source config declarations are source evidence, and secret material is never copied.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Inspect an authorized running instance's effective feature-flag state and trigger the associated feature; record both effective value and observed effect. A config file alone is not runtime proof. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="facets/performance-resource-behaviour/README.md">
# Performance and Resource Behaviour Facet

**Maturity:** Draft — Software Rules specification 0.3.0  
**Facet ID:** `performance-resource-behaviour`

## 1. Purpose and boundary

Quantitative runtime characteristics and resource consumption under a defined workload and measurement setup: latency, throughput, concurrency, CPU, memory, storage, network, startup, and saturation. Excludes subjective quality claims without measurements.

The facet records facts established from the running target. Source declarations and contracts may guide scenarios but must be recorded with their own evidence class.

## 2. Observation unit

The primary observation unit is a **measurement / workload interval**. A single execution may produce multiple observations and link to observations from other facets. Do not combine unrelated events into a single opaque record.

## 3. Observable payload dimensions

The conceptual payload should support:
- Metric name/definition.
- Value.
- Unit.
- Aggregation/statistic.
- Measurement boundary.
- Start/end.
- Workload and concurrency.
- Sample count.
- Warm/cold state.
- Hardware/runtime/build.
- Resource scope.
- Collection method.
- Sampling/overhead.
- uncertainty.

These dimensions describe the facet's semantic inventory. The current serialization mapping is in [`schemas/v1/facets/`](././schemas/v1/facets/); the JSON Schema defines the draft 0.2.0 wire structure, while this document defines the intended meaning. The schema does not prove that a particular capture inventoried every property required by its declared replication scope. Preserve raw evidence and record normalization separately.

## 4. Scenario requirements

A useful scenario identifies:
- Target/build, environment, relevant configuration, and system boundary.
- Initial state, actor/principal, and preconditions.
- Trigger and ordered actions or events.
- Inputs and relevant external dependency state.
- Observable questions and stopping/settling condition.
- Expected outcome only when an independent oracle/contract exists.

Record one execution per attempt. Repeated runs must remain separately identifiable.

## 5. Evidence requirements

Use evidence appropriate to the facet and identify the actual runtime method: external black-box observation, platform/runtime inspection, or runtime instrumentation. Record tool/protocol/version, time/order, sampling, permissions, redaction, and known limitations. Link raw records where possible. A source file or declared contract is not runtime evidence.

## 6. Missingness and limitations

Distinguish observed empty/zero/false from unknown, not observed, unavailable, not applicable, redacted, partial, and conflicting. State which dimensions were not captured and why. Do not infer absence from missing telemetry or a single execution.

## 7. Cross-facet relationships

Link to API/Behaviour for operation under test; Background Processing for queue lag; Configuration for runtime settings; Errors/Recovery for saturation failures.

Cross-facet links must use shared capture/target/execution identity and explicit correlation where available. Temporal proximity alone is not proof of causality.

## 8. Worked conceptual example

Run a fixed request workload and record p50/p95/p99 latency, throughput, concurrency, and CPU/memory over a defined interval. Do not compare percentiles with different populations or measurement boundaries. Illustrative only.

## 9. Research and mapping

Reuse relevant standards and platform conventions where they solve a specific part of the facet; do not treat any one of them as the complete Software Rules representation. See [standards review](././research/STANDARDS-REVIEW.md) and [references](././research/REFERENCES.md).

## 10. Serialization mapping and remaining limits

The corresponding typed payload schema is maintained in `schemas/v1/facets/`. Schema validation checks the declared serialization shape; it does not determine whether the inventory is exhaustive, whether the observation is true, or whether evidence is semantically sufficient. Those determinations remain governed by the common model, the Replication Completeness Rule, and the conformance review process.
</file>

<file path="comparison/README.md">
# Comparison specification

**Status:** Draft — Phase 5  
**Purpose:** Define a reproducible, evidence-bounded comparison between two Software Rules captures.

## Reading order

1. [Comparison model](COMPARISON-MODEL.md)
2. [Normalization](NORMALIZATION.md)
3. [Matching rules](MATCHING-RULES.md)
4. [Difference classification](DIFFERENCE-CLASSIFICATION.md)
5. [Coverage and limitations](COVERAGE-AND-LIMITATIONS.md)

The machine-readable report structure is in `schemas/v1/comparison-report.schema.json`. Worked examples are in `comparison/examples/`.

## Normative boundary

Comparison operates on captured records and evidence. It does not infer unobserved behaviour, silently repair incomplete captures, or treat source-derived rules and declared contracts as runtime observations. A result applies only to the declared captures, matched conditions, facets, dimensions, and evidence.

</file>

<file path="comparison/COMPARISON-MODEL.md">
# Comparison Model

**Maturity:** Draft — Software Rules specification 0.3.0  
**Normative terms:** MUST, MUST NOT, SHOULD, MAY are used in their ordinary specification sense.

## 1. Purpose

A comparison evaluates two independently produced captures: a reference capture and an implementation capture. It determines where their observed behaviour agrees, differs, cannot be established, conflicts, or cannot fairly be compared.

It is not a source-code diff, visual similarity score, test-suite pass rate, or proof of universal equivalence.

## 2. Inputs and preconditions

A comparison MUST identify both capture IDs and schema versions. It MUST declare the facets, scenarios, conditions, and dimensions within scope, plus known exclusions and limitations.

Before comparing a pair, the process MUST assess:
- system boundaries and target/build identities;
- scenario intent, actions, inputs, preconditions, actor/permissions, initial state, and relevant configuration;
- runtime environment and dependency conditions that materially affect the result;
- facet and dimension compatibility;
- observation method, evidence quality, time/order, and capture completeness.

A difference in implementation technology is not itself a reason to reject comparison. A difference in observable semantics or relevant conditions may be.

## 3. Pipeline

1. **Validate inputs.** Validate each capture against its declared schema version and perform cross-record integrity checks.
2. **Declare scope.** Choose the facets, scenarios, dimensions, conditions, and exclusions. Do not widen scope after seeing results without recording the change.
3. **Align scenarios and conditions.** Establish which executions represent the same intended experiment. Retain unmatched executions.
4. **Align records.** Match observations/rules only where identity and scope are sufficiently supported.
5. **Project and normalize.** Derive comparison values through versioned, documented transformations. Preserve raw values and evidence.
6. **Compare dimensions.** Apply the declared comparison basis and any justified tolerance.
7. **Classify.** Emit one classification per evaluated dimension/record relationship, including uncertainty and incomparability.
8. **Summarize coverage.** Report declared, observed, missing, unknown, unavailable, not-applicable, and comparable units for each side.
9. **Conclude narrowly.** State what the evidence establishes within the declared scope and list limitations.

## 4. Comparison unit

The comparison unit is a facet-specific observable dimension under an aligned scenario, execution condition, subject, and relevant state. A whole record may contain multiple dimensions; it MUST NOT be declared a match merely because one dimension matches.

A comparison result links to its alignment and, where applicable, the source observation IDs on both sides. A result may aggregate multiple observations only when the aggregation rule is explicit and repeatable.

## 5. Comparison bases

- **Exact:** values are equal under the facet's explicitly defined equality semantics. Raw byte equality is not implied unless the dimension says so.
- **Normalized:** values are equal after named, versioned normalization operations.
- **Semantic:** a documented facet-specific evaluator determines equivalent meaning. The evaluator, version, inputs, and rationale MUST be recorded; human review MUST be identified as such.
- **Tolerance:** numeric or measured values fall within an explicitly justified metric and tolerance.
- **None:** no valid comparison was performed; use for unknown, conflicting, or not-comparable outcomes.

A basis MUST NOT be upgraded after results are known merely to obtain a match. Semantic equivalence MUST NOT be asserted by generic string similarity or an undocumented AI judgment.

## 6. Result and overall conclusion

Every result is local to a dimension and its evidence. Overall report status is:
- `agreement-within-observed-scope`: all in-scope comparable dimensions match and no unresolved in-scope result remains;
- `differences-found`: at least one supported mismatch, missing, or additional result exists;
- `inconclusive`: evidence is insufficient or unresolved results prevent a supported conclusion;
- `not-comparable`: the declared comparison cannot establish a valid shared scope.

The report MUST set `scopeBounded` true and `universalEquivalenceClaimed` false. Agreement is never a claim that all possible inputs or states are equivalent.

## 7. Replication completeness gate

Observed agreement and replication-scope completeness are separate determinations. A report MUST retain the completeness status of the reference and implementation captures and the combined result. If either capture is incomplete or undetermined, the report MAY state that the compared observations agree within the observed scope, but MUST NOT describe the result as faithful replication, complete equivalence, or proof that the declared scope has been reproduced. Required inventory gaps remain gaps even when every available comparison result is a match. A structurally valid inventory is not proof that the inventory itself is exhaustive; that requires explicit scope review and facet/domain analysis.

## 8. Repeated and nondeterministic behaviour

Repeated executions MUST remain individually identifiable. A single run MUST NOT be treated as the complete distribution of nondeterministic behaviour. If comparing distributions, define the sampling window, sample count, aggregation/statistical method, confidence or uncertainty treatment, and environmental controls. Otherwise compare executions individually and report variability as unresolved.

## 9. Evidence classes

Primary runtime comparison MUST use runtime observations supported by runtime evidence. Source-derived rules and declared contracts MAY be shown as contextual or secondary comparisons, but MUST be labelled and MUST NOT satisfy runtime coverage. Contract-versus-runtime checks are a separate relationship from reference-runtime versus implementation-runtime comparison.

## 10. Output

The report structure is defined by `schemas/v1/comparison-report.schema.json`. The report MUST preserve capture references, normalization profile, record alignments, per-dimension results, coverage, conclusion, and limitations. It MUST remain traceable to original capture records.

</file>

<file path="comparison/NORMALIZATION.md">
# Normalization

**Maturity:** Draft — Software Rules specification 0.3.0

## 1. Purpose

Normalization creates a comparison projection from a raw observation. It does not rewrite, replace, or erase the original observation or evidence.

Every normalization operation MUST identify its input dimension, method, method version, parameters, output representation, and whether information was discarded. Operations MUST be deterministic for the same inputs and declared parameters, unless explicitly classified as probabilistic; probabilistic transformations are not eligible for exact comparison.

## 2. General rules

1. Preserve raw observations and evidence unchanged.
2. Store normalized values as derived comparison data linked to the raw observation IDs.
3. Apply the same declared operation/version to both sides where meaningful.
4. Record every transformation in order; do not hide chained transformations.
5. Do not normalize away distinctions that may affect software behaviour.
6. If a safe transformation cannot be established, leave values unnormalized and classify as unknown or not-comparable.
7. Normalization must be facet- and dimension-aware. There is no universal deep-sort, lowercase, trim, or stringify operation.

## 3. Common normalization domains

### Identifiers
- Capture-local record IDs are not cross-implementation semantic identity.
- Explicit stable domain identifiers may be compared when their namespace and lifecycle are the same.
- Generated IDs, memory addresses, random tokens, session IDs, and framework-generated keys MUST NOT be equated merely because their shape or position matches.
- Volatile identifiers may be masked only when the field is proven irrelevant to the compared outcome; record the mask rule and retain the raw value.

### Time
- Parse timestamps with their declared timezone/offset; compare instants after conversion to a common timeline.
- Preserve original timestamp, precision, timezone, and clock-source uncertainty.
- Do not remove time ordering or latency differences by rounding unless a declared tolerance justifies it.
- Wall-clock timestamps and monotonic durations are distinct quantities.

### Units and numeric values
- Convert units only when dimensions are compatible and conversion is defined. Record source unit, target unit, conversion, and precision.
- Do not round before applying the declared tolerance.
- Distinguish integer counts, decimal quantities, percentages, ratios, and measured durations.
- Floating-point comparisons require a metric and explicit absolute and/or relative tolerance; do not assume exact binary equality is meaningful.

### Collections and ordering
- Preserve order where the facet defines order as observable: UI paint order, tab order, message sequence, API arrays, workflow steps, and priority lists.
- Treat a collection as unordered only when its semantics explicitly say order is irrelevant. Canonical sorting then requires a stable, documented key.
- Duplicate elements MUST be retained unless the domain explicitly defines set semantics.

### Text and strings
- Unicode normalization, whitespace folding, case folding, locale handling, and line-ending normalization are separate operations, not automatic defaults.
- Preserve locale, encoding, and directionality where relevant.
- Do not strip punctuation, labels, accessibility names, or visible content as "noise" without a facet-specific justification.

### Structured values
- Object/property ordering may be ignored only where the data format defines it as semantically irrelevant.
- Absent, null, false, zero, empty string, and empty collection remain distinct.
- Redacted, unavailable, unknown, not observed, not applicable, partial, and conflicting states MUST remain distinct.
- Do not recursively sort every array or coerce unlike types.

### Geometry and presentation
- Coordinate space, viewport, device scale, scroll position, font availability, rendering engine, and layout environment are comparison conditions.
- CSS pixels, device pixels, points, and physical units are not interchangeable without a recorded conversion.
- Geometry tolerances MUST be explicit and justified by the capture method and purpose.
- Pixel-image comparison and resolved-layout comparison are separate dimensions; one cannot silently substitute for the other.

### Performance and resource measurements
- Record workload, warm/cold state, hardware/runtime, sampling, aggregation, and measurement method.
- Compare distributions or declared statistics rather than selecting a convenient single sample.
- Report measurement noise and uncertainty. Do not treat a tolerance as universal across environments.

## 4. Canonical serialization

Canonical serialization MAY be used to compare structured values only after semantic ordering, numeric representation, Unicode, and missingness rules are fixed for that facet. A serialization algorithm/version MUST be named. Canonical bytes are a derived artifact, not a replacement for source data.

## 5. Normalization profile

A report identifies a versioned profile and lists operations by facet and dimension. Each operation records method/version, parameters, input/output representation, and `preservesRaw: true`. A profile change can change comparison results and therefore requires a new profile version.

</file>

<file path="comparison/MATCHING-RULES.md">
# Matching Rules

**Maturity:** Draft — Software Rules specification 0.3.0

## 1. Matching is an evidence-backed alignment, not a similarity guess

A record pair is aligned only when there is a defensible basis for saying the records concern the same intended scenario, subject, and observable dimension. Similar names, array positions, visual proximity, or creation order alone are insufficient.

## 2. Alignment sequence

1. Align scenario definitions by explicit scenario mapping or equivalent trigger, inputs, preconditions, actor, and expected observable questions.
2. Align executions only when scenario intent and materially relevant conditions agree.
3. Align subjects/components within the relevant facet and boundary.
4. Align observations by facet, subject, dimension, state/condition, and temporal relationship.
5. Align rules only when their propositions and applicability conditions are equivalent enough to compare.

Do not align records across different facets unless a documented cross-facet mapping defines the comparison question.

## 3. Preferred identity evidence

Use the strongest available basis in this order, while checking that it is actually stable across the two implementations:

1. Shared domain identifier in the same namespace and lifecycle.
2. Explicit reference-to-implementation mapping supplied and reviewed by a human.
3. Scenario + subject + facet + condition + dimension mapping with evidence.
4. Facet-specific semantic mapping with documented evaluator and rationale.

Capture-local IDs are links within one capture, not portable identity. Names, selectors, paths, and labels may change across implementations and require contextual evidence.

## 4. Cardinality and ambiguity

- One-to-one alignment is preferred but not mandatory.
- One-to-many or many-to-one alignment is allowed only where the facet semantics justify aggregation or decomposition; record all member IDs and the aggregation method.
- If more than one plausible candidate remains, classify alignment as ambiguous; do not choose the most similar candidate silently.
- If no counterpart exists in the declared scope, retain a reference-only or implementation-only alignment. Whether this becomes missing/additional depends on scope and coverage, not simply absence from a file.
- Unmatched records MUST remain visible in the report.

## 5. Conditions and execution context

Scenario names need not be identical, but the intent and relevant inputs must align. Differences in user role, authorization, locale, timezone, feature flags, configuration, initial state, dependency state, platform, viewport, device scale, or workload can invalidate direct comparison if they affect the dimension.

A condition mismatch should produce not-comparable or an explicit separate stratum, not a mismatch attributed to implementation behaviour.

## 6. Runtime/source/contract boundaries

Primary runtime alignment pairs runtime observations with runtime observations. Source-derived rules may be aligned with other source-derived rules as a separate analysis. Declared contracts may be compared with declared contracts. Comparing a runtime observation against a contract is a conformance question and MUST be labelled separately; it is not runtime parity.

</file>

<file path="comparison/DIFFERENCE-CLASSIFICATION.md">
# Difference Classification

**Maturity:** Draft — Software Rules specification 0.3.0

Each result classifies one aligned facet dimension. Classifications are mutually exclusive per result.

| Classification | Meaning | Required handling |
|---|---|---|
| `match` | Comparable values agree under the declared basis. | Record basis and both source observations. |
| `mismatch` | Comparable values differ under the declared basis. | Record both values, basis, and evidence. |
| `missing` | A required in-scope observation/value is absent on one or both sides despite adequate capture opportunity. | State `missingSide`; do not use when capture completeness is unknown. |
| `additional` | One side has an in-scope observable behaviour/dimension with no counterpart on the other. | Identify which side and why it is within scope. |
| `unknown` | Evidence or state is insufficient to determine the value or result. | Preserve the specific unknown/not-observed/unavailable reason. |
| `conflicting` | Credible observations for the same aligned condition contradict one another and cannot be reconciled. | Retain all observations and describe conflict; do not select one silently. |
| `not-comparable` | A valid comparison cannot be made because scope, conditions, facet, units, or semantics are incompatible. | State the incompatibility; no pass/fail implication. |

## Decision order

1. Confirm alignment and condition compatibility. If not, use not-comparable or ambiguous alignment.
2. Determine whether evidence exists and is adequate on both sides. If not, use unknown unless absence is established under adequate coverage.
3. Check for unresolved contradictory observations. If present, use conflicting.
4. Establish whether the dimension is required/in-scope and whether a counterpart should exist.
5. If a required counterpart is absent despite adequate coverage, use missing; if one side has a genuinely extra in-scope behaviour, use additional.
6. Only then compare values and choose match or mismatch.

## Missing versus additional

Missing means an expected in-scope item is absent on a side. Additional means an observed in-scope item exists on one side without a counterpart. The report's `missingSide` field identifies reference, implementation, or both for `missing`; the rationale identifies the side for `additional`. A record outside declared scope is neither.

## No implicit pass

Unknown, conflicting, and not-comparable are not matches. Empty result sets do not imply agreement. A report with unresolved in-scope dimensions cannot conclude agreement-within-observed-scope.

</file>

<file path="comparison/COVERAGE-AND-LIMITATIONS.md">
# Coverage and Limitations

**Maturity:** Draft — Software Rules specification 0.3.0

## 1. Coverage denominator

Coverage is meaningful only relative to declared scope. Each capture must identify the scenarios, facets, subjects, and observable dimensions it intended to examine. Reports summarize both sides independently and identify their shared comparable subset.

Do not calculate a percentage without a defensible denominator. If the declared units are unknown or not enumerable, report counts/statuses and explain why no percentage is available.

## 2. Replication-scope completeness

For replication-oriented work, each capture MUST declare its replication scope and carry an explicit property inventory. Every required property is identified by facet, subject, and dimension, with a capture state and evidence/observation references where available.

Completeness MUST be reported separately from observed agreement. A comparison may find that every captured property matches while both captures remain incomplete. Such a result MUST NOT be described as faithful replication, complete equivalence, or proof that the rendered screens/systems are the same.

A required property marked partial, not observed, unknown, unavailable, conflicting, or source-inferred prevents a complete status. A source-derived inference does not satisfy a runtime capture requirement. Optional exclusions require a reason and remain visibly outside the declared replication obligation.

A completeness percentage alone is insufficient: one missing critical property can invalidate reproduction even when many low-impact properties are captured. Completeness must be traceable to individual inventory entries and their evidence.

## 3. Required coverage distinctions

Keep separate:
- declared units;
- observed units;
- not observed;
- unknown;
- unavailable (tool/platform/retention limitation);
- not applicable;
- partial;
- conflicting;
- shared comparable units;
- incomparable units.

A unit is not covered merely because a capture file contains a record for the same facet. The relevant dimension and conditions must have been examined.

## 4. Bounded conclusions

- **Agreement within observed scope** is permitted only when every in-scope comparable dimension is matched and no in-scope missing, additional, unknown, conflicting, or not-comparable result remains unresolved.
- **Differences found** applies when at least one supported mismatch, missing, or additional result exists.
- **Inconclusive** applies when evidence gaps or unresolved results prevent either conclusion.
- **Not comparable** applies when no defensible common scope can be established.

A conclusion must identify capture IDs, schema versions, profile, scope, and limitations. It MUST NOT claim that the systems are equivalent in general, universally equivalent, or identical for untested inputs.

## 5. Repeated executions

Report execution counts and variability. Averages or representative samples MUST NOT conceal outliers or inconsistent outcomes. If sampling is insufficient to characterize nondeterministic behaviour, say so.

## 6. Coverage is not quality

High coverage does not prove evidence quality, correct scenario design, or semantic completeness. Low coverage does not prove a mismatch. Coverage and comparison results are separate report dimensions.

## 7. Threats to validity

Common threats include different builds/configurations, environmental drift, different initial states, hidden external dependencies, clocks, locale, actor permissions, data fixtures, unstable IDs, sampling bias, flaky execution, instrumentation effects, lossy normalization, and incomplete evidence retention. Record threats that could materially alter the result.


## Replication inventory status accounting

Coverage reports should preserve the distinct inventory states rather than collapsing them into a single observed/not-observed count. In addition to captured/observed units, report partial, not observed, unknown, unavailable, conflicting, source-inferred, not-applicable, and excluded units where present. These counts summarize the inventory; they do not prove that the inventory itself is exhaustive or that its evidence is semantically adequate. A partial unit remains unresolved for replication completeness even when it contains useful observations.

</file>

<file path="examples/CAPTURE-AGENT-GUIDE.md">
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

</file>

<file path="schemas/v1/README.md">
# Schema v1 (Draft)

**Maturity:** Draft, not a stable release  
**JSON Schema dialect:** Draft 2020-12  
**Schema draft version:** 0.2.0 (reserved compatibility directory: v1); compatibility is not guaranteed before a stable release.
**Overall specification release:** 0.3.0 Draft. The schema and specification versions are independent.

## Files

- `capture.schema.json` — capture manifest and record collections.
- `records.schema.json` — common target, coverage, scenario, execution, observation, rule, contract, and evidence definitions.
- `facet-payloads.schema.json` — union of the facet payloads.
- `facets/*.schema.json` — 15 typed facet payloads.
- `comparison-report.schema.json` — comparison report structure, alignments, normalization profile, result classifications, coverage, and bounded conclusion.

All schemas use stable URN identifiers under `urn:software-rules:schema:v1:`. The `v1` path/namespace identifies the intended major compatibility family; the current draft version is `0.2.0`, not a stable 1.0.0 release. The corresponding overall specification snapshot is `0.3.0` Draft. These URNs are identifiers, not network retrieval endpoints.

## Normative distinctions

- Runtime observations require a runtime method, an execution or runtime interval, and at least one evidence reference.
- Runtime rules link to runtime observations.
- Source-derived rules use a separate record and source evidence references, plus explicit verification state.
- Declared contracts remain separate from both.
- Expected outcomes are stored on scenario definitions; actual facts are observations; evaluation is not embedded into either.
- Field-state objects distinguish observed, not observed, unknown, unavailable, not applicable, redacted, conflicting, and partial.
- Every capture requires `replicationScope`, including a declared property inventory and an explicit completeness assessment. Captured/partial items link to runtime observations and evidence.
- Replication completeness is separate from schema validity, record integrity, and agreement among compared observations. A structurally valid capture may still be explicitly incomplete.
- Omission is not equivalent to null, false, zero, or an empty collection.
- Unknown facet-specific fields belong under `extensions`; core records reject unrecognized sibling properties.

## Comparison boundary

The report schema validates local structure and classification constraints. It does not verify that referenced captures, observations, alignments, normalization operations, or evidence IDs exist or are semantically compatible. It does not calculate results. Cross-record integrity and comparison correctness require conformance procedures beyond JSON Schema.

See `comparison/` for the normative comparison model and limitations.

</file>

<file path="schemas/v1/capture.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:capture",
  "title": "Software Rules capture",
  "type": "object",
  "properties": {
    "schemaVersion": {
      "const": "0.2.0"
    },
    "captureId": {
      "type": "string",
      "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    },
    "purpose": {
      "type": "string",
      "minLength": 1
    },
    "target": {
      "$ref": "urn:software-rules:schema:v1:records#/$defs/target"
    },
    "scope": {
      "type": "object",
      "properties": {
        "description": {
          "type": "string",
          "minLength": 1
        },
        "facetIds": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 1
        },
        "subjects": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "scenarioIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        }
      },
      "required": [
        "description",
        "facetIds"
      ],
      "additionalProperties": false
    },
    "collector": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string",
          "minLength": 1
        },
        "version": {
          "type": "string"
        },
        "agentId": {
          "type": "string"
        },
        "methodDescription": {
          "type": "string"
        }
      },
      "required": [
        "name"
      ],
      "additionalProperties": false
    },
    "scenarios": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/scenario"
      },
      "minItems": 0
    },
    "executions": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/execution"
      },
      "minItems": 0
    },
    "observations": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/observation"
      },
      "minItems": 0
    },
    "runtimeRules": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/runtimeRule"
      },
      "minItems": 0
    },
    "sourceRules": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/sourceRule"
      },
      "minItems": 0
    },
    "declaredContracts": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/declaredContract"
      },
      "minItems": 0
    },
    "evidence": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/evidence"
      },
      "minItems": 0
    },
    "coverage": {
      "type": "array",
      "items": {
        "$ref": "urn:software-rules:schema:v1:records#/$defs/coverageItem"
      },
      "minItems": 1
    },
    "limitations": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "extensions": {
      "type": "object"
    },
    "replicationScope": {
      "type": "object",
      "properties": {
        "scopeId": {
          "type": "string",
          "minLength": 1
        },
        "description": {
          "type": "string",
          "minLength": 1
        },
        "facets": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 1,
          "uniqueItems": true
        },
        "propertyInventory": {
          "type": "array",
          "minItems": 1,
          "items": {
            "type": "object",
            "properties": {
              "propertyId": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
              },
              "facet": {
                "type": "string",
                "minLength": 1
              },
              "subject": {
                "type": "string",
                "minLength": 1
              },
              "dimension": {
                "type": "string",
                "minLength": 1
              },
              "requirement": {
                "enum": [
                  "required",
                  "optional"
                ]
              },
              "status": {
                "enum": [
                  "captured",
                  "partial",
                  "not-observed",
                  "unknown",
                  "unavailable",
                  "conflicting",
                  "source-inferred",
                  "not-applicable",
                  "excluded"
                ]
              },
              "observationRefs": {
                "type": "array",
                "items": {
                  "type": "string",
                  "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
                },
                "uniqueItems": true
              },
              "evidenceRefs": {
                "type": "array",
                "items": {
                  "type": "string",
                  "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
                },
                "uniqueItems": true
              },
              "rationale": {
                "type": "string",
                "minLength": 1
              },
              "exclusionReason": {
                "type": "string",
                "minLength": 1
              }
            },
            "required": [
              "propertyId",
              "facet",
              "subject",
              "dimension",
              "requirement",
              "status"
            ],
            "additionalProperties": false,
            "allOf": [
              {
                "if": {
                  "properties": {
                    "status": {
                      "enum": [
                        "captured",
                        "partial"
                      ]
                    }
                  },
                  "required": [
                    "status"
                  ]
                },
                "then": {
                  "properties": {
                    "observationRefs": {
                      "minItems": 1
                    },
                    "evidenceRefs": {
                      "minItems": 1
                    }
                  },
                  "required": [
                    "observationRefs",
                    "evidenceRefs"
                  ]
                }
              },
              {
                "if": {
                  "properties": {
                    "status": {
                      "const": "excluded"
                    }
                  },
                  "required": [
                    "status"
                  ]
                },
                "then": {
                  "properties": {
                    "requirement": {
                      "const": "optional"
                    }
                  },
                  "required": [
                    "exclusionReason"
                  ]
                }
              },
              {
                "if": {
                  "properties": {
                    "status": {
                      "enum": [
                        "not-observed",
                        "unknown",
                        "unavailable",
                        "conflicting",
                        "source-inferred",
                        "not-applicable"
                      ]
                    }
                  },
                  "required": [
                    "status"
                  ]
                },
                "then": {
                  "required": [
                    "rationale"
                  ]
                }
              }
            ]
          }
        },
        "completeness": {
          "type": "object",
          "properties": {
            "status": {
              "enum": [
                "complete",
                "incomplete",
                "undetermined"
              ]
            },
            "assessedAt": {
              "type": "string",
              "format": "date-time"
            },
            "assessmentMethod": {
              "type": "string",
              "minLength": 1
            },
            "rationale": {
              "type": "string",
              "minLength": 1
            }
          },
          "required": [
            "status",
            "assessedAt",
            "assessmentMethod",
            "rationale"
          ],
          "additionalProperties": false
        }
      },
      "required": [
        "scopeId",
        "description",
        "facets",
        "propertyInventory",
        "completeness"
      ],
      "additionalProperties": false
    }
  },
  "required": [
    "schemaVersion",
    "captureId",
    "createdAt",
    "purpose",
    "target",
    "scope",
    "collector",
    "coverage",
    "replicationScope"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/records.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:records",
  "$defs": {
    "id": {
      "type": "string",
      "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
    },
    "target": {
      "type": "object",
      "properties": {
        "targetId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "systemName": {
          "type": "string",
          "minLength": 1
        },
        "systemVersion": {
          "type": "string"
        },
        "build": {
          "type": "object",
          "properties": {
            "version": {
              "type": "string"
            },
            "revision": {
              "type": "string"
            },
            "artifactDigest": {
              "type": "string"
            }
          },
          "additionalProperties": false
        },
        "boundary": {
          "type": "object",
          "properties": {
            "included": {
              "type": "array",
              "items": {
                "type": "string",
                "minLength": 1
              },
              "minItems": 1
            },
            "excluded": {
              "type": "array",
              "items": {
                "type": "string",
                "minLength": 1
              },
              "minItems": 0
            },
            "description": {
              "type": "string",
              "minLength": 1
            }
          },
          "required": [
            "description"
          ],
          "additionalProperties": false
        },
        "environment": {
          "type": "object",
          "properties": {
            "platform": {
              "type": "string",
              "minLength": 1
            },
            "os": {
              "type": "string",
              "minLength": 1
            },
            "runtime": {
              "type": "string",
              "minLength": 1
            },
            "device": {
              "type": "string",
              "minLength": 1
            },
            "browser": {
              "type": "string",
              "minLength": 1
            },
            "region": {
              "type": "string",
              "minLength": 1
            },
            "configuration": {
              "$ref": "#/$defs/fieldState"
            }
          },
          "additionalProperties": false
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "targetId",
        "systemName",
        "boundary"
      ],
      "additionalProperties": false
    },
    "fieldState": {
      "type": "object",
      "properties": {
        "state": {
          "enum": [
            "observed",
            "not-observed",
            "unknown",
            "unavailable",
            "not-applicable",
            "redacted",
            "conflicting",
            "partial"
          ]
        },
        "value": {},
        "reason": {
          "type": "string"
        },
        "evidenceRefs": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        }
      },
      "required": [
        "state"
      ],
      "additionalProperties": false
    },
    "coverageItem": {
      "type": "object",
      "properties": {
        "facet": {
          "type": "string"
        },
        "subject": {
          "type": "string"
        },
        "dimension": {
          "type": "string"
        },
        "status": {
          "enum": [
            "planned",
            "attempted",
            "observed",
            "partial",
            "unavailable",
            "not-observed",
            "not-applicable"
          ]
        },
        "reason": {
          "type": "string"
        },
        "scenarioIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "executionIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        }
      },
      "required": [
        "facet",
        "status"
      ],
      "additionalProperties": false
    },
    "expectedOutcome": {
      "type": "object",
      "properties": {
        "outcomeId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "statement": {
          "type": "string",
          "minLength": 1
        },
        "origin": {
          "enum": [
            "requirement",
            "declared-contract",
            "test-oracle",
            "other"
          ]
        },
        "contractId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "sourceRef": {
          "type": "string",
          "minLength": 1
        }
      },
      "required": [
        "outcomeId",
        "statement",
        "origin"
      ],
      "additionalProperties": false
    },
    "scenario": {
      "type": "object",
      "properties": {
        "scenarioId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "title": {
          "type": "string",
          "minLength": 1
        },
        "purpose": {
          "type": "string",
          "minLength": 1
        },
        "facetIds": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 1
        },
        "subject": {
          "type": "string",
          "minLength": 1
        },
        "preconditions": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "initialState": {
          "$ref": "#/$defs/fieldState"
        },
        "actor": {
          "$ref": "#/$defs/fieldState"
        },
        "trigger": {
          "type": "string",
          "minLength": 1
        },
        "actions": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "sequence": {
                "type": "integer",
                "minimum": 0
              },
              "action": {
                "type": "string",
                "minLength": 1
              },
              "input": {},
              "expectedOutcomeId": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
              }
            },
            "required": [
              "sequence",
              "action"
            ],
            "additionalProperties": false
          },
          "minItems": 0
        },
        "inputs": {
          "type": "object"
        },
        "expectedOutcomes": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/expectedOutcome"
          },
          "minItems": 0
        },
        "observableQuestions": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "stoppingCriteria": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "scenarioId",
        "title",
        "facetIds"
      ],
      "additionalProperties": false
    },
    "execution": {
      "type": "object",
      "properties": {
        "executionId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "scenarioId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "targetId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "startedAt": {
          "type": "string",
          "format": "date-time"
        },
        "endedAt": {
          "type": "string",
          "format": "date-time"
        },
        "status": {
          "enum": [
            "completed",
            "failed",
            "aborted",
            "partial",
            "inconclusive"
          ]
        },
        "actualContext": {
          "type": "object"
        },
        "actualInitialState": {
          "$ref": "#/$defs/fieldState"
        },
        "actualInputs": {
          "type": "object"
        },
        "trigger": {
          "type": "string",
          "minLength": 1
        },
        "actions": {
          "type": "array",
          "items": {
            "type": "object"
          },
          "minItems": 0
        },
        "deviations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "collector": {
          "type": "object",
          "properties": {
            "name": {
              "type": "string",
              "minLength": 1
            },
            "version": {
              "type": "string"
            },
            "agentId": {
              "type": "string"
            }
          },
          "additionalProperties": false
        },
        "correlationIds": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "executionId",
        "scenarioId",
        "targetId",
        "startedAt",
        "status"
      ],
      "additionalProperties": false
    },
    "observation": {
      "type": "object",
      "properties": {
        "observationId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "targetId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "executionId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "runtimeInterval": {
          "type": "object",
          "properties": {
            "startedAt": {
              "type": "string",
              "format": "date-time"
            },
            "endedAt": {
              "type": "string",
              "format": "date-time"
            },
            "scope": {
              "type": "string",
              "minLength": 1
            }
          },
          "required": [
            "startedAt"
          ],
          "additionalProperties": false
        },
        "facet": {
          "type": "string",
          "minLength": 1
        },
        "subject": {
          "type": "string",
          "minLength": 1
        },
        "observedAt": {
          "type": "string",
          "format": "date-time"
        },
        "sequence": {
          "type": "integer",
          "minimum": 0
        },
        "method": {
          "type": "object",
          "properties": {
            "class": {
              "enum": [
                "external",
                "platform-inspection",
                "instrumentation"
              ]
            },
            "procedure": {
              "type": "string",
              "minLength": 1
            },
            "tool": {
              "type": "string"
            },
            "toolVersion": {
              "type": "string"
            },
            "interface": {
              "type": "string"
            },
            "sampling": {
              "type": "string"
            },
            "observerEffects": {
              "type": "array",
              "items": {
                "type": "string",
                "minLength": 1
              },
              "minItems": 0
            }
          },
          "required": [
            "class",
            "procedure"
          ],
          "additionalProperties": false
        },
        "conditions": {
          "type": "object"
        },
        "trigger": {
          "type": "string",
          "minLength": 1
        },
        "payload": {
          "$ref": "urn:software-rules:schema:v1:facet-payloads"
        },
        "rawValue": {},
        "normalizedValue": {},
        "normalization": {
          "type": "object",
          "properties": {
            "procedure": {
              "type": "string",
              "minLength": 1
            },
            "version": {
              "type": "string"
            },
            "sourceUnit": {
              "type": "string"
            },
            "targetUnit": {
              "type": "string"
            },
            "precision": {
              "type": "string"
            }
          },
          "additionalProperties": false
        },
        "evidenceRefs": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 1
        },
        "status": {
          "enum": [
            "observed",
            "partial",
            "conflicting"
          ]
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "redactions": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "observationId",
        "targetId",
        "facet",
        "subject",
        "method",
        "payload",
        "evidenceRefs",
        "status"
      ],
      "additionalProperties": false,
      "anyOf": [
        {
          "required": [
            "executionId"
          ]
        },
        {
          "required": [
            "runtimeInterval"
          ]
        }
      ]
    },
    "runtimeRule": {
      "type": "object",
      "properties": {
        "ruleId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "facet": {
          "type": "string",
          "minLength": 1
        },
        "subject": {
          "type": "string",
          "minLength": 1
        },
        "proposition": {
          "type": "string",
          "minLength": 1
        },
        "trigger": {
          "type": "string",
          "minLength": 1
        },
        "applicability": {
          "type": "object"
        },
        "status": {
          "enum": [
            "proposed",
            "supported",
            "qualified",
            "contradicted",
            "unresolved",
            "retired"
          ]
        },
        "supportingObservationIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "qualifyingObservationIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "contradictingObservationIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "coverageRefs": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "revisionOf": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "ruleId",
        "facet",
        "subject",
        "proposition",
        "status",
        "supportingObservationIds"
      ],
      "additionalProperties": false
    },
    "sourceRule": {
      "type": "object",
      "properties": {
        "ruleId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "facet": {
          "type": "string",
          "minLength": 1
        },
        "subject": {
          "type": "string",
          "minLength": 1
        },
        "proposition": {
          "type": "string",
          "minLength": 1
        },
        "reasoning": {
          "type": "string",
          "minLength": 1
        },
        "sourceEvidenceRefs": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 1
        },
        "assumptions": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "reachability": {
          "enum": [
            "established",
            "not-established",
            "unknown"
          ]
        },
        "buildInclusion": {
          "enum": [
            "established",
            "not-established",
            "unknown"
          ]
        },
        "deployment": {
          "enum": [
            "established",
            "not-established",
            "unknown"
          ]
        },
        "execution": {
          "enum": [
            "established",
            "not-established",
            "unknown"
          ]
        },
        "verificationState": {
          "enum": [
            "unverified",
            "runtime-supported",
            "runtime-contradicted",
            "superseded"
          ]
        },
        "linkedRuntimeRuleIds": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "ruleId",
        "facet",
        "subject",
        "proposition",
        "reasoning",
        "sourceEvidenceRefs",
        "verificationState"
      ],
      "additionalProperties": false
    },
    "declaredContract": {
      "type": "object",
      "properties": {
        "contractId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "contractType": {
          "type": "string",
          "minLength": 1
        },
        "title": {
          "type": "string",
          "minLength": 1
        },
        "issuer": {
          "type": "string"
        },
        "artifact": {
          "type": "object",
          "properties": {
            "uri": {
              "type": "string"
            },
            "version": {
              "type": "string"
            },
            "revision": {
              "type": "string"
            },
            "digest": {
              "type": "string"
            },
            "mediaType": {
              "type": "string"
            }
          },
          "additionalProperties": false
        },
        "scope": {
          "type": "string",
          "minLength": 1
        },
        "statements": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "statementId": {
                "type": "string",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
              },
              "text": {
                "type": "string",
                "minLength": 1
              },
              "location": {
                "type": "string"
              }
            },
            "required": [
              "statementId",
              "text"
            ],
            "additionalProperties": false
          },
          "minItems": 0
        },
        "retrievedAt": {
          "type": "string",
          "format": "date-time"
        },
        "evidenceRefs": {
          "type": "array",
          "items": {
            "type": "string",
            "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
          },
          "minItems": 0
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "contractId",
        "contractType",
        "artifact",
        "scope"
      ],
      "additionalProperties": false
    },
    "evidence": {
      "type": "object",
      "properties": {
        "evidenceId": {
          "type": "string",
          "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
        },
        "evidenceClass": {
          "enum": [
            "runtime",
            "source-artifact",
            "declared-contract",
            "supporting-context"
          ]
        },
        "evidenceType": {
          "type": "string",
          "minLength": 1
        },
        "mediaType": {
          "type": "string"
        },
        "origin": {
          "type": "object",
          "properties": {
            "targetId": {
              "type": "string",
              "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
            },
            "executionId": {
              "type": "string",
              "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
            },
            "collector": {
              "type": "string"
            },
            "sourceUri": {
              "type": "string"
            },
            "sourceRevision": {
              "type": "string"
            },
            "location": {
              "type": "string"
            }
          },
          "additionalProperties": false
        },
        "capturedAt": {
          "type": "string",
          "format": "date-time"
        },
        "embedded": {},
        "locator": {
          "type": "string"
        },
        "digest": {
          "type": "string",
          "pattern": "^[A-Fa-f0-9]+$"
        },
        "sizeBytes": {
          "type": "integer",
          "minimum": 0
        },
        "redaction": {
          "type": "object",
          "properties": {
            "status": {
              "enum": [
                "none",
                "partial",
                "full"
              ]
            },
            "description": {
              "type": "string"
            },
            "paths": {
              "type": "array",
              "items": {
                "type": "string",
                "minLength": 1
              },
              "minItems": 0
            }
          },
          "required": [
            "status"
          ],
          "additionalProperties": false
        },
        "retention": {
          "type": "object",
          "properties": {
            "status": {
              "enum": [
                "retained",
                "external",
                "unavailable",
                "expired"
              ]
            },
            "access": {
              "type": "string"
            },
            "expiresAt": {
              "type": "string",
              "format": "date-time"
            }
          },
          "required": [
            "status"
          ],
          "additionalProperties": false
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 0
        },
        "extensions": {
          "type": "object"
        }
      },
      "required": [
        "evidenceId",
        "evidenceClass",
        "evidenceType",
        "capturedAt",
        "retention"
      ],
      "additionalProperties": false
    }
  }
}

</file>

<file path="schemas/v1/facet-payloads.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facet-payloads",
  "oneOf": [
    {
      "$ref": "urn:software-rules:schema:v1:facets/interface"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/behavior"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/business-rules"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/data"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/persistence"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/api"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/messaging"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/identity-authentication"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/authorization-permissions"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/security-controls"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/background-processing"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/errors-recovery"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/integrations"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/configuration"
    },
    {
      "$ref": "urn:software-rules:schema:v1:facets/performance-resource-behaviour"
    }
  ]
}

</file>

<file path="schemas/v1/comparison-report.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:comparison-report",
  "title": "Software Rules comparison report",
  "description": "A bounded comparison of two identified captures. Results are evidence-scoped and do not assert universal system equivalence.",
  "type": "object",
  "properties": {
    "schemaVersion": {
      "const": "0.2.0"
    },
    "reportId": {
      "type": "string",
      "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
    },
    "createdAt": {
      "type": "string",
      "format": "date-time"
    },
    "referenceCapture": {
      "$ref": "#/$defs/captureRef"
    },
    "implementationCapture": {
      "$ref": "#/$defs/captureRef"
    },
    "comparisonScope": {
      "type": "object",
      "properties": {
        "description": {
          "type": "string",
          "minLength": 1
        },
        "facets": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "minItems": 1,
          "uniqueItems": true
        },
        "scenarioIds": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          },
          "uniqueItems": true
        },
        "conditions": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          }
        },
        "excludedDimensions": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          }
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          }
        }
      },
      "required": [
        "description",
        "facets"
      ],
      "additionalProperties": false
    },
    "normalizationProfile": {
      "$ref": "#/$defs/normalizationProfile"
    },
    "alignments": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/alignment"
      }
    },
    "results": {
      "type": "array",
      "items": {
        "$ref": "#/$defs/result"
      }
    },
    "coverage": {
      "$ref": "#/$defs/coverage"
    },
    "conclusion": {
      "$ref": "#/$defs/conclusion"
    },
    "limitations": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      }
    },
    "extensions": {
      "type": "object"
    },
    "replicationCompleteness": {
      "type": "object",
      "properties": {
        "referenceStatus": {
          "enum": [
            "complete",
            "incomplete",
            "undetermined"
          ]
        },
        "implementationStatus": {
          "enum": [
            "complete",
            "incomplete",
            "undetermined"
          ]
        },
        "result": {
          "enum": [
            "complete-both",
            "incomplete-reference",
            "incomplete-implementation",
            "incomplete-both",
            "undetermined"
          ]
        },
        "statement": {
          "type": "string",
          "minLength": 1
        }
      },
      "required": [
        "referenceStatus",
        "implementationStatus",
        "result",
        "statement"
      ],
      "additionalProperties": false
    }
  },
  "required": [
    "schemaVersion",
    "reportId",
    "createdAt",
    "referenceCapture",
    "implementationCapture",
    "comparisonScope",
    "alignments",
    "results",
    "coverage",
    "conclusion",
    "replicationCompleteness"
  ],
  "additionalProperties": false,
  "$defs": {
    "id": {
      "type": "string",
      "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
    },
    "captureRef": {
      "type": "object",
      "properties": {
        "captureId": {
          "$ref": "#/$defs/id"
        },
        "schemaVersion": {
          "type": "string",
          "minLength": 1
        },
        "artifactRef": {
          "type": "string",
          "minLength": 1
        }
      },
      "required": [
        "captureId",
        "schemaVersion"
      ],
      "additionalProperties": false
    },
    "normalizationProfile": {
      "type": "object",
      "properties": {
        "profileId": {
          "$ref": "#/$defs/id"
        },
        "version": {
          "type": "string",
          "minLength": 1
        },
        "operations": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "operationId": {
                "$ref": "#/$defs/id"
              },
              "facet": {
                "type": "string",
                "minLength": 1
              },
              "dimension": {
                "type": "string",
                "minLength": 1
              },
              "method": {
                "type": "string",
                "minLength": 1
              },
              "methodVersion": {
                "type": "string",
                "minLength": 1
              },
              "inputRepresentation": {
                "type": "string",
                "minLength": 1
              },
              "outputRepresentation": {
                "type": "string",
                "minLength": 1
              },
              "preservesRaw": {
                "const": true
              },
              "parameters": {
                "type": "object"
              }
            },
            "required": [
              "operationId",
              "facet",
              "dimension",
              "method",
              "methodVersion",
              "inputRepresentation",
              "outputRepresentation",
              "preservesRaw"
            ],
            "additionalProperties": false
          }
        }
      },
      "required": [
        "profileId",
        "version",
        "operations"
      ],
      "additionalProperties": false
    },
    "alignment": {
      "type": "object",
      "properties": {
        "alignmentId": {
          "$ref": "#/$defs/id"
        },
        "facet": {
          "type": "string",
          "minLength": 1
        },
        "referenceRecordIds": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/id"
          },
          "uniqueItems": true
        },
        "implementationRecordIds": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/id"
          },
          "uniqueItems": true
        },
        "status": {
          "enum": [
            "paired",
            "reference-only",
            "implementation-only",
            "ambiguous",
            "not-aligned"
          ]
        },
        "identityBasis": {
          "enum": [
            "stable-identifier",
            "scenario-subject-facet-condition",
            "explicit-mapping",
            "semantic-review",
            "none"
          ]
        },
        "rationale": {
          "type": "string",
          "minLength": 1
        }
      },
      "required": [
        "alignmentId",
        "facet",
        "referenceRecordIds",
        "implementationRecordIds",
        "status",
        "identityBasis",
        "rationale"
      ],
      "additionalProperties": false,
      "allOf": [
        {
          "if": {
            "properties": {
              "status": {
                "const": "paired"
              }
            },
            "required": [
              "status"
            ]
          },
          "then": {
            "properties": {
              "referenceRecordIds": {
                "minItems": 1
              },
              "implementationRecordIds": {
                "minItems": 1
              },
              "identityBasis": {
                "not": {
                  "const": "none"
                }
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "status": {
                "const": "reference-only"
              }
            },
            "required": [
              "status"
            ]
          },
          "then": {
            "properties": {
              "referenceRecordIds": {
                "minItems": 1
              },
              "implementationRecordIds": {
                "maxItems": 0
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "status": {
                "const": "implementation-only"
              }
            },
            "required": [
              "status"
            ]
          },
          "then": {
            "properties": {
              "referenceRecordIds": {
                "maxItems": 0
              },
              "implementationRecordIds": {
                "minItems": 1
              }
            }
          }
        }
      ]
    },
    "tolerance": {
      "type": "object",
      "properties": {
        "metric": {
          "type": "string",
          "minLength": 1
        },
        "absolute": {
          "type": "number",
          "minimum": 0
        },
        "relative": {
          "type": "number",
          "minimum": 0
        },
        "unit": {
          "type": "string",
          "minLength": 1
        },
        "rationale": {
          "type": "string",
          "minLength": 1
        }
      },
      "required": [
        "metric",
        "rationale"
      ],
      "additionalProperties": false
    },
    "result": {
      "type": "object",
      "properties": {
        "resultId": {
          "$ref": "#/$defs/id"
        },
        "alignmentId": {
          "$ref": "#/$defs/id"
        },
        "facet": {
          "type": "string",
          "minLength": 1
        },
        "dimension": {
          "type": "string",
          "minLength": 1
        },
        "classification": {
          "enum": [
            "match",
            "mismatch",
            "missing",
            "additional",
            "unknown",
            "conflicting",
            "not-comparable"
          ]
        },
        "missingSide": {
          "enum": [
            "reference",
            "implementation",
            "both"
          ]
        },
        "comparisonBasis": {
          "enum": [
            "exact",
            "normalized",
            "semantic",
            "tolerance",
            "none"
          ]
        },
        "referenceObservationIds": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/id"
          },
          "uniqueItems": true
        },
        "implementationObservationIds": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/id"
          },
          "uniqueItems": true
        },
        "referenceValue": {
          "description": "Optional comparison projection; raw observation remains in its capture."
        },
        "implementationValue": {
          "description": "Optional comparison projection; raw observation remains in its capture."
        },
        "normalizationOperationIds": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/id"
          },
          "uniqueItems": true
        },
        "tolerance": {
          "$ref": "#/$defs/tolerance"
        },
        "reason": {
          "type": "string",
          "minLength": 1
        },
        "evidenceRefs": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/id"
          }
        }
      },
      "required": [
        "resultId",
        "alignmentId",
        "facet",
        "dimension",
        "classification",
        "comparisonBasis",
        "reason"
      ],
      "additionalProperties": false,
      "allOf": [
        {
          "if": {
            "properties": {
              "classification": {
                "const": "missing"
              }
            },
            "required": [
              "classification"
            ]
          },
          "then": {
            "required": [
              "missingSide"
            ]
          }
        },
        {
          "if": {
            "properties": {
              "classification": {
                "const": "match"
              }
            },
            "required": [
              "classification"
            ]
          },
          "then": {
            "properties": {
              "comparisonBasis": {
                "enum": [
                  "exact",
                  "normalized",
                  "semantic",
                  "tolerance"
                ]
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "classification": {
                "enum": [
                  "unknown",
                  "conflicting",
                  "not-comparable"
                ]
              }
            },
            "required": [
              "classification"
            ]
          },
          "then": {
            "properties": {
              "comparisonBasis": {
                "const": "none"
              }
            }
          }
        },
        {
          "if": {
            "properties": {
              "comparisonBasis": {
                "const": "tolerance"
              }
            },
            "required": [
              "comparisonBasis"
            ]
          },
          "then": {
            "required": [
              "tolerance"
            ]
          }
        }
      ]
    },
    "coverageSide": {
      "type": "object",
      "properties": {
        "declaredUnits": {
          "type": "integer",
          "minimum": 0
        },
        "observedUnits": {
          "type": "integer",
          "minimum": 0
        },
        "notObservedUnits": {
          "type": "integer",
          "minimum": 0
        },
        "unknownUnits": {
          "type": "integer",
          "minimum": 0
        },
        "unavailableUnits": {
          "type": "integer",
          "minimum": 0
        },
        "notApplicableUnits": {
          "type": "integer",
          "minimum": 0
        },
        "partialUnits": {
          "type": "integer",
          "minimum": 0
        },
        "conflictingUnits": {
          "type": "integer",
          "minimum": 0
        },
        "sourceInferredUnits": {
          "type": "integer",
          "minimum": 0
        },
        "excludedUnits": {
          "type": "integer",
          "minimum": 0
        }
      },
      "required": [
        "declaredUnits",
        "observedUnits"
      ],
      "additionalProperties": false
    },
    "coverage": {
      "type": "object",
      "properties": {
        "reference": {
          "$ref": "#/$defs/coverageSide"
        },
        "implementation": {
          "$ref": "#/$defs/coverageSide"
        },
        "sharedComparableUnits": {
          "type": "integer",
          "minimum": 0
        },
        "incomparableUnits": {
          "type": "integer",
          "minimum": 0
        },
        "limitations": {
          "type": "array",
          "items": {
            "type": "string",
            "minLength": 1
          }
        }
      },
      "required": [
        "reference",
        "implementation",
        "sharedComparableUnits",
        "incomparableUnits"
      ],
      "additionalProperties": false
    },
    "conclusion": {
      "type": "object",
      "properties": {
        "status": {
          "enum": [
            "agreement-within-observed-scope",
            "differences-found",
            "inconclusive",
            "not-comparable"
          ]
        },
        "statement": {
          "type": "string",
          "minLength": 1
        },
        "scopeBounded": {
          "const": true
        },
        "universalEquivalenceClaimed": {
          "const": false
        }
      },
      "required": [
        "status",
        "statement",
        "scopeBounded",
        "universalEquivalenceClaimed"
      ],
      "additionalProperties": false
    }
  }
}
</file>

<file path="schemas/v1/facets/interface.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/interface",
  "title": "interface facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "interface"
    },
    "kind": {
      "const": "snapshot"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "platformContext": {
      "type": "object"
    },
    "viewport": {
      "type": "object",
      "properties": {
        "width": {
          "type": "number"
        },
        "height": {
          "type": "number"
        },
        "unit": {
          "const": "css-px"
        },
        "deviceScaleFactor": {
          "type": "number"
        },
        "orientation": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "roots": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "minItems": 0
    },
    "nodes": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "nodeId": {
            "type": "string",
            "minLength": 1
          },
          "parentId": {
            "type": "string"
          },
          "order": {
            "type": "integer",
            "minimum": 0
          },
          "nodeType": {
            "type": "string",
            "minLength": 1
          },
          "attributes": {
            "type": "object"
          },
          "state": {
            "type": "object"
          },
          "content": {},
          "resolvedProperties": {
            "type": "object"
          },
          "geometry": {
            "type": "object"
          },
          "positioning": {
            "type": "object"
          },
          "visibility": {
            "type": "object"
          },
          "layering": {
            "type": "object"
          },
          "assetRefs": {
            "type": "array",
            "items": {
              "type": "string",
              "minLength": 1
            },
            "minItems": 0
          }
        },
        "required": [
          "nodeId",
          "nodeType"
        ],
        "additionalProperties": false
      },
      "minItems": 0
    },
    "accessibilityTree": {},
    "assets": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "uiState": {
      "type": "object"
    },
    "renderingEvidence": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "completeness": {
      "type": "object"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/behavior.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/behavior",
  "title": "behavior facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "behavior"
    },
    "kind": {
      "const": "triggered-operation"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "trigger": {
      "type": "string",
      "minLength": 1
    },
    "preconditions": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "actor": {
      "$ref": "urn:software-rules:schema:v1:records#/$defs/fieldState"
    },
    "actions": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "sequence": {
            "type": "integer"
          },
          "action": {
            "type": "string",
            "minLength": 1
          },
          "input": {}
        },
        "required": [
          "sequence",
          "action"
        ],
        "additionalProperties": false
      },
      "minItems": 0
    },
    "stateTransitions": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "from": {},
          "to": {},
          "at": {
            "type": "string",
            "format": "date-time"
          }
        },
        "additionalProperties": false
      },
      "minItems": 0
    },
    "outputs": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "emittedEvents": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "sideEffects": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "timing": {
      "type": "object"
    },
    "termination": {
      "type": "string"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/business-rules.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/business-rules",
  "title": "business-rules facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "business-rules"
    },
    "kind": {
      "const": "domain-decision"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "decisionSubject": {
      "type": "string",
      "minLength": 1
    },
    "inputs": {
      "type": "object"
    },
    "conditions": {
      "type": "object"
    },
    "ruleIdentifier": {
      "type": "string"
    },
    "evaluatedCriteria": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "decision": {},
    "calculation": {
      "type": "object",
      "properties": {
        "operands": {
          "type": "array",
          "items": {},
          "minItems": 0
        },
        "result": {},
        "unit": {
          "type": "string"
        },
        "precision": {
          "type": "string"
        },
        "rounding": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "effectivePeriod": {
      "type": "object"
    },
    "actor": {
      "type": "string"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/data.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/data",
  "title": "data facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "data"
    },
    "kind": {
      "const": "data-value"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "dataSubject": {
      "type": "string",
      "minLength": 1
    },
    "fieldPath": {
      "type": "string",
      "minLength": 1
    },
    "observedValue": {},
    "observedType": {
      "type": "string",
      "minLength": 1
    },
    "nullability": {
      "enum": [
        "nullable",
        "non-null",
        "unknown",
        "not-applicable"
      ]
    },
    "format": {
      "type": "string"
    },
    "relationships": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "constraints": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "transformations": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "validation": {
      "type": "object"
    },
    "serialization": {
      "type": "object"
    },
    "redaction": {
      "type": "object"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/persistence.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/persistence",
  "title": "persistence facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "persistence"
    },
    "kind": {
      "const": "state-operation"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "store": {
      "type": "string",
      "minLength": 1
    },
    "operation": {
      "enum": [
        "read",
        "create",
        "write",
        "update",
        "delete",
        "query",
        "transaction",
        "other"
      ]
    },
    "selector": {},
    "beforeState": {},
    "afterState": {},
    "transaction": {
      "type": "object"
    },
    "commitResult": {
      "type": "string"
    },
    "consistency": {
      "type": "object"
    },
    "ordering": {
      "type": "string"
    },
    "durabilityInterval": {
      "type": "object"
    },
    "concurrency": {
      "type": "object"
    },
    "retention": {
      "type": "object"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/api.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/api",
  "title": "api facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "api"
    },
    "kind": {
      "const": "request-response"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "protocol": {
      "type": "string",
      "minLength": 1
    },
    "endpoint": {
      "type": "string",
      "minLength": 1
    },
    "method": {
      "type": "string",
      "minLength": 1
    },
    "target": {
      "type": "string",
      "minLength": 1
    },
    "request": {
      "type": "object",
      "properties": {
        "path": {
          "type": "string"
        },
        "query": {
          "type": "object"
        },
        "headers": {
          "type": "object"
        },
        "body": {},
        "authContext": {
          "type": "object"
        }
      },
      "additionalProperties": false
    },
    "response": {
      "type": "object",
      "properties": {
        "status": {
          "type": "integer"
        },
        "headers": {
          "type": "object"
        },
        "body": {},
        "contentType": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "timing": {
      "type": "object"
    },
    "correlationIds": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "redirects": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "retries": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "transportError": {
      "type": "object"
    },
    "sideEffectObservationIds": {
      "type": "array",
      "items": {
        "type": "string",
        "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
      },
      "minItems": 0
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/messaging.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/messaging",
  "title": "messaging facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "messaging"
    },
    "kind": {
      "const": "message-lifecycle"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "channel": {
      "type": "string",
      "minLength": 1
    },
    "message": {
      "type": "object",
      "properties": {
        "messageId": {
          "type": "string"
        },
        "correlationId": {
          "type": "string"
        },
        "causationId": {
          "type": "string"
        },
        "headers": {
          "type": "object"
        },
        "payload": {}
      },
      "additionalProperties": false
    },
    "producer": {
      "type": "string"
    },
    "consumer": {
      "type": "string"
    },
    "publishedAt": {
      "type": "string",
      "format": "date-time"
    },
    "acceptedAt": {
      "type": "string",
      "format": "date-time"
    },
    "deliveryAttempts": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "ordering": {
      "type": "object"
    },
    "acknowledgement": {
      "type": "object"
    },
    "redelivery": {
      "type": "object"
    },
    "deadLetter": {
      "type": "object"
    },
    "processingOutcome": {
      "type": "object"
    },
    "brokerContext": {
      "type": "object"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/identity-authentication.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/identity-authentication",
  "title": "identity-authentication facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "identity-authentication"
    },
    "kind": {
      "const": "authentication-event"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "principalRef": {
      "type": "string",
      "minLength": 1
    },
    "mechanism": {
      "type": "string",
      "minLength": 1
    },
    "protocol": {
      "type": "string"
    },
    "credentialType": {
      "type": "string",
      "minLength": 1
    },
    "issuer": {
      "type": "string"
    },
    "audience": {
      "type": "string"
    },
    "session": {
      "type": "object"
    },
    "challenge": {
      "type": "object"
    },
    "outcome": {
      "enum": [
        "success",
        "failure",
        "step-up",
        "inconclusive"
      ]
    },
    "claims": {
      "type": "object"
    },
    "expiry": {
      "type": "string",
      "format": "date-time"
    },
    "refresh": {
      "type": "object"
    },
    "revocation": {
      "type": "object"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/authorization-permissions.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/authorization-permissions",
  "title": "authorization-permissions facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "authorization-permissions"
    },
    "kind": {
      "const": "access-decision"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "principalRef": {
      "type": "string",
      "minLength": 1
    },
    "authenticationContextRef": {
      "type": "string"
    },
    "action": {
      "type": "string",
      "minLength": 1
    },
    "resource": {
      "type": "string",
      "minLength": 1
    },
    "contextAttributes": {
      "type": "object"
    },
    "policyEvidence": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "decision": {
      "enum": [
        "permit",
        "deny",
        "indeterminate"
      ]
    },
    "enforcementPoint": {
      "type": "string",
      "minLength": 1
    },
    "response": {
      "type": "object"
    },
    "reason": {
      "type": "string"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/security-controls.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/security-controls",
  "title": "security-controls facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "security-controls"
    },
    "kind": {
      "const": "security-control-outcome"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "testObjective": {
      "type": "string",
      "minLength": 1
    },
    "authorizedScope": {
      "type": "string",
      "minLength": 1
    },
    "control": {
      "type": "string",
      "minLength": 1
    },
    "stimulusClass": {
      "type": "string",
      "minLength": 1
    },
    "environment": {
      "type": "object"
    },
    "observedOutcome": {
      "enum": [
        "detected",
        "blocked",
        "allowed",
        "contained",
        "not-detected",
        "inconclusive"
      ]
    },
    "controlResponse": {
      "type": "object"
    },
    "telemetryRefs": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "observedImpact": {
      "type": "object"
    },
    "safetyConstraints": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/background-processing.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/background-processing",
  "title": "background-processing facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "background-processing"
    },
    "kind": {
      "const": "job-lifecycle"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "job": {
      "type": "string",
      "minLength": 1
    },
    "trigger": {
      "type": "string",
      "minLength": 1
    },
    "schedule": {
      "type": "object"
    },
    "enqueue": {
      "type": "object"
    },
    "worker": {
      "type": "object"
    },
    "lifecycle": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "attemptCount": {
      "type": "integer",
      "minimum": 0
    },
    "startedAt": {
      "type": "string",
      "format": "date-time"
    },
    "endedAt": {
      "type": "string",
      "format": "date-time"
    },
    "inputs": {
      "type": "object"
    },
    "output": {},
    "sideEffects": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "timeout": {
      "type": "object"
    },
    "cancellation": {
      "type": "object"
    },
    "retry": {
      "type": "object"
    },
    "terminalResult": {
      "type": "string"
    },
    "initiatingCorrelationId": {
      "type": "string"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/errors-recovery.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/errors-recovery",
  "title": "errors-recovery facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "errors-recovery"
    },
    "kind": {
      "const": "failure-recovery-event"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "trigger": {
      "type": "string",
      "minLength": 1
    },
    "operationRef": {
      "type": "string",
      "minLength": 1
    },
    "error": {
      "type": "object",
      "properties": {
        "category": {
          "type": "string"
        },
        "code": {
          "type": "string"
        },
        "message": {
          "type": "string"
        }
      },
      "additionalProperties": false
    },
    "origin": {
      "type": "string"
    },
    "propagationBoundary": {
      "type": "string",
      "minLength": 1
    },
    "recoveryActions": {
      "type": "array",
      "items": {
        "type": "object"
      },
      "minItems": 0
    },
    "recoveryState": {
      "type": "string"
    },
    "terminalOutcome": {
      "type": "string"
    },
    "timing": {
      "type": "object"
    },
    "impact": {
      "type": "object"
    },
    "expectedRejection": {
      "type": "boolean"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/integrations.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/integrations",
  "title": "integrations facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "integrations"
    },
    "kind": {
      "const": "external-interaction"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "provider": {
      "type": "string",
      "minLength": 1
    },
    "boundary": {
      "type": "string",
      "minLength": 1
    },
    "direction": {
      "enum": [
        "inbound",
        "outbound",
        "bidirectional"
      ]
    },
    "operation": {
      "type": "string",
      "minLength": 1
    },
    "protocolRef": {
      "type": "string"
    },
    "requestRef": {
      "type": "string"
    },
    "responseRef": {
      "type": "string"
    },
    "credentialContext": {
      "type": "object"
    },
    "resilience": {
      "type": "object"
    },
    "mapping": {
      "type": "object"
    },
    "dependencyOutcome": {
      "type": "string"
    },
    "correlation": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      },
      "minItems": 0
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/configuration.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/configuration",
  "title": "configuration facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "configuration"
    },
    "kind": {
      "const": "effective-configuration"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "key": {
      "type": "string",
      "minLength": 1
    },
    "value": {},
    "redacted": {
      "type": "boolean"
    },
    "valueType": {
      "type": "string"
    },
    "unit": {
      "type": "string"
    },
    "origin": {
      "type": "string"
    },
    "scope": {
      "type": "string"
    },
    "precedence": {
      "type": "integer"
    },
    "activationTime": {
      "type": "string",
      "format": "date-time"
    },
    "mutability": {
      "type": "string"
    },
    "reloadBehaviour": {
      "type": "string"
    },
    "targetContext": {
      "type": "object"
    },
    "effectObservationIds": {
      "type": "array",
      "items": {
        "type": "string",
        "pattern": "^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$"
      },
      "minItems": 0
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="schemas/v1/facets/performance-resource-behaviour.schema.json">
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "urn:software-rules:schema:v1:facets/performance-resource-behaviour",
  "title": "performance-resource-behaviour facet payload",
  "type": "object",
  "properties": {
    "facet": {
      "const": "performance-resource-behaviour"
    },
    "kind": {
      "const": "measurement"
    },
    "subject": {
      "type": "string",
      "minLength": 1
    },
    "metric": {
      "type": "string",
      "minLength": 1
    },
    "definition": {
      "type": "string"
    },
    "value": {
      "type": "number"
    },
    "unit": {
      "type": "string",
      "minLength": 1
    },
    "statistic": {
      "enum": [
        "min",
        "max",
        "mean",
        "median",
        "p50",
        "p90",
        "p95",
        "p99",
        "count",
        "rate",
        "sum",
        "other"
      ]
    },
    "measurementBoundary": {
      "type": "string",
      "minLength": 1
    },
    "startedAt": {
      "type": "string",
      "format": "date-time"
    },
    "endedAt": {
      "type": "string",
      "format": "date-time"
    },
    "workload": {
      "type": "object"
    },
    "concurrency": {
      "type": "integer",
      "minimum": 0
    },
    "sampleCount": {
      "type": "integer",
      "minimum": 0
    },
    "warmState": {
      "enum": [
        "cold",
        "warm",
        "mixed",
        "unknown"
      ]
    },
    "hardware": {
      "type": "object"
    },
    "runtime": {
      "type": "object"
    },
    "resourceScope": {
      "type": "string"
    },
    "collectionMethod": {
      "type": "string",
      "minLength": 1
    },
    "sampling": {
      "type": "string"
    },
    "uncertainty": {
      "type": "object"
    },
    "extensions": {
      "type": "object"
    }
  },
  "required": [
    "facet",
    "kind",
    "subject"
  ],
  "additionalProperties": false
}

</file>

<file path="conformance/runtime/README.md">
# Runtime browser conformance harness

This harness runs the three Task Board implementations in Chromium under the same fixed environment and retains machine-readable observations and screenshots.

## Run

```bash
npm install --prefix conformance/runtime
npx --prefix conformance/runtime playwright install --with-deps chromium
npm run capture --prefix conformance/runtime
```

The script starts a local fixture server and supplies a deterministic in-memory API route adapter. It captures:

- Full-page screenshots for empty, populated, completed, filtered, deleted, keyboard-operated, and API-failure states.
- The rendered DOM hierarchy and text.
- Every computed CSS property and pseudo-element content for every element, plus element geometry and rendered DOM hierarchy.
- Native semantics, ARIA attributes, focus order samples, and native required-field validation.
- API request/response events and rejected-request behavior.
- Page errors and visible error/recovery UI (including an explicit record when none exists).

The expanded probe sequence additionally tests leading/trailing whitespace normalization, duplicate titles, HTML-like/Unicode and long title values, mixed active/completed task counts, filter results, completion toggle-back, deletion, and identifier samples. Probe results are retained in each variant's JSON output under businessDataProbes.

It compares reference and independent baseline screenshots pixel-for-pixel for seven common workflow states. The successful Phase 6 run produced zero differing pixels in all seven states; the deliberately mutated build produced a 272-pixel mismatch in the one-active state. It also asserts matching baseline API traces and runtime error outcomes.

## Output

The script writes `runtime-output/` containing one JSON capture per implementation, PNG screenshots, per-state pixel-diff images, and `comparison.json`. GitHub Actions uploads this directory as the `task-board-runtime-captures` artifact.

## Interpretation and limits

A passing run establishes only that the enumerated Task Board states were executed and that the baseline pair rendered identically under the recorded Chromium/viewport environment. It does not prove that every conceivable software rule has been discovered, nor does it establish cross-platform font/raster equivalence. Computed style and pixel rendering are environment-dependent. The API remains an in-memory adapter; production transport, server, persistence, identity, and authorization are outside this fixture's declared boundary.

A capture is not replication-complete merely because the automation passes. The property inventory must be reviewed against the actual output artifacts, and unresolved required properties must remain incomplete. The CI job intentionally does not promote a capture to complete automatically. The Phase 6 Task Board inventories were reviewed against the output archive and are now marked complete for their explicit declared scope; see `examples/task-board/captures/`.


The expanded business/data probe sequence has been added to the harness but must be executed and its outputs reviewed before any associated inventory property is promoted from partial to captured.


The dedicated workflow is defined in .github/workflows/phase6-expanded-conformance.yml. It runs the expanded capture, integrity tests, and schema validation on relevant pushes and pull requests, then uploads the runtime-output directory as a 30-day artifact. The first run must be checked before treating the new probe outputs as verified.


The expanded probe suite passed in [run #45858743131](https://github.com/REMAREMA6/software-rules/actions/runs/45858743131). The 41-file [runtime evidence artifact](https://github.com/REMAREMA6/software-rules/actions/runs/45858743131/artifacts/15136459580) includes probe outputs for reference, independent, and mutated builds. The suite confirmed title trimming, duplicate acceptance, literal HTML-like/Unicode rendering, a 512-character title, mixed-state counts/filters, completion toggle-back, multiple deletion, identifiers, and PATCH samples. These results support the specific properties recorded as captured; the title maximum remains unknown.

</file>

<file path="conformance/runtime/capture.mjs">
import fs from "node:fs/promises";
import path from "node:path";
import http from "node:http";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const output = path.resolve(root, "runtime-output");
await fs.rm(output, { recursive: true, force: true });
await fs.mkdir(output, { recursive: true });

const variants = {
  reference: "examples/task-board/reference/index.html",
  independent: "examples/task-board/independent/index.html",
  mutated: "examples/task-board/independent-mutated/index.html"
};
const server = http.createServer(async (req, res) => {
  const key = new URL(req.url, "http://localhost").pathname.slice(1);
  const file = variants[key];
  if (!file) { res.writeHead(404).end("Not found"); return; }
  try {
    const html = await fs.readFile(path.join(root, file));
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
  } catch { res.writeHead(500).end("Unable to load fixture"); }
});
await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));

const browser = await chromium.launch({ headless: true });
const captures = {};
const apiLog = {};
const pageErrors = {};

async function runVariant(name) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  let records = [];
  let nextId = 1;
  let failNext = false;
  apiLog[name] = [];
  pageErrors[name] = [];
  page.on("pageerror", error => pageErrors[name].push(error.message));
  await page.route("**/api/tasks**", async route => {
    const request = route.request();
    const method = request.method();
    const url = new URL(request.url());
    const body = request.postDataJSON?.() ?? null;
    if (failNext) {
      failNext = false;
      apiLog[name].push({ method, path: url.pathname, request: body, response: { status: 503, body: { error: "Service unavailable" } } });
      await route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ error: "Service unavailable" }) });
      return;
    }
    let response;
    if (method === "POST" && url.pathname === "/api/tasks") {
      const record = { id: String(nextId++), title: body.title, completed: false };
      records.push(record); response = { status: 200, body: record };
    } else if (method === "PATCH") {
      const id = url.pathname.split("/").pop();
      records = records.map(item => item.id === id ? { ...item, ...body } : item);
      response = { status: 200, body: records.find(item => item.id === id) };
    } else if (method === "DELETE") {
      const id = url.pathname.split("/").pop();
      records = records.filter(item => item.id !== id);
      response = { status: 200, body: { deleted: true, id } };
    } else {
      response = { status: 404, body: { error: "Not found" } };
    }
    apiLog[name].push({ method, path: url.pathname, request: body, response });
    await route.fulfill({ status: response.status, contentType: "application/json", body: JSON.stringify(response.body) });
  });

  await page.goto(`http://127.0.0.1:4173/${name}`);
  const snapshots = {};
  async function save(label) {
    const file = `${name}-${label}.png`;
    await page.screenshot({ path: path.join(output, file), fullPage: true });
    snapshots[label] = {
      screenshot: file,
      url: page.url(),
      viewport: page.viewportSize(),
      document: await page.locator("body").evaluate(body => {
        const describe = element => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          const attrs = Object.fromEntries([...element.attributes].map(a => [a.name, a.value]));
          return {
            tag: element.tagName.toLowerCase(), id: element.id || null,
            classes: [...element.classList], attributes: attrs,
            text: [...element.childNodes].filter(n => n.nodeType === Node.TEXT_NODE).map(n => n.textContent.trim()).filter(Boolean).join(" "),
            rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height, top: rect.top, right: rect.right, bottom: rect.bottom, left: rect.left },
            computed: Object.fromEntries(Array.from(style).map(property => [property, style.getPropertyValue(property)])),
            pseudoElements: {
              before: getComputedStyle(element, "::before").content,
              after: getComputedStyle(element, "::after").content
            },
            children: [...element.children].map(describe)
          };
        };
        return describe(body);
      }),
      accessibilityTree: await page.locator("body").ariaSnapshot(),
      accessibilitySemantics: await page.locator("body").evaluate(body => [...body.querySelectorAll("*")].map(el => ({
        tag: el.tagName.toLowerCase(), role: el.getAttribute("role"),
        ariaLabel: el.getAttribute("aria-label"), ariaLive: el.getAttribute("aria-live"),
        ariaPressed: el.getAttribute("aria-pressed"), ariaRequired: el.getAttribute("aria-required"),
        name: el.getAttribute("name"), type: el.getAttribute("type"),
        tabIndex: el.tabIndex, disabled: "disabled" in el ? el.disabled : null
      }))),
      visibleText: await page.locator("body").innerText(),
      focusedElement: await page.evaluate(() => ({
        tag: document.activeElement?.tagName.toLowerCase(),
        id: document.activeElement?.id || null,
        ariaLabel: document.activeElement?.getAttribute("aria-label")
      }))
    };
  }

  await save("empty");
  // Native required-field validation: empty submission must not call the API.
  await page.getByRole("button", { name: "Add task" }).click();
  snapshots.empty.nativeValidation = await page.locator("#task-input, #title").evaluate(el => ({
    valid: el.checkValidity(), validationMessage: el.validationMessage
  }));
  snapshots.empty.apiRequestCountAfterEmptySubmit = apiLog[name].length;

  const input = page.locator("#task-input, #title");
  await input.fill("   ");
  await page.getByRole("button", { name: "Add task" }).click();
  snapshots.empty.whitespaceSubmission = {
    inputValue: await input.inputValue(),
    taskCount: await page.locator("li").count(),
    apiRequestCount: apiLog[name].length
  };

  await input.fill("Prepare release notes");
  await page.getByRole("button", { name: "Add task" }).click();
  await page.getByText("Prepare release notes").waitFor();
  await save("one-active");

  // Keyboard focus order and keyboard form submission.
  await page.reload();
  await page.keyboard.press("Tab");
  const firstFocus = await page.evaluate(() => ({ tag: document.activeElement.tagName.toLowerCase(), id: document.activeElement.id }));
  await page.keyboard.type("Keyboard-created task");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await page.getByText("Keyboard-created task").waitFor();
  // Tab through real focus order; activate every control with keyboard keys only.
  async function tabUntil(selector) {
    for (let attempt = 0; attempt < 12; attempt++) {
      await page.keyboard.press("Tab");
      if (await page.locator(selector).evaluate(element => element === document.activeElement)) return;
    }
    throw new Error(`Keyboard focus did not reach ${selector}`);
  }
  await tabUntil('[data-filter="active"]');
  await page.keyboard.press("Enter");
  const keyboardActiveCount = await page.locator("li").count();
  await tabUntil('[data-filter="completed"]');
  await page.keyboard.press("Enter");
  const keyboardCompletedCount = await page.locator("li").count();
  await tabUntil('[data-filter="all"]');
  await page.keyboard.press("Enter");
  await tabUntil('input[type="checkbox"]');
  const checkboxFocused = await page.locator('input[type="checkbox"]').evaluate(element => element === document.activeElement);
  if (!checkboxFocused) throw new Error("Keyboard tab sequence did not focus the task checkbox");
  await page.keyboard.press(" ");
  await page.waitForFunction(() => document.querySelector('input[type="checkbox"]')?.checked === true);
  const expectedKeyboardSummary = name === "mutated" ? "1 tasks · 0 active" : "1 task · 0 active";
  await page.waitForFunction(expected => document.querySelector("#summary, #meta")?.textContent === expected, expectedKeyboardSummary);
  const keyboardCompletedSummary = await page.locator("#summary, #meta").innerText();
  await tabUntil('button[aria-label="Delete Keyboard-created task"]');
  await page.keyboard.press("Enter");
  await page.getByText("Keyboard-created task").waitFor({ state: "detached" });
  // Return to All using keyboard before the pointer-driven visual-state run.
  await tabUntil('[data-filter="all"]');
  await page.keyboard.press("Enter");
  if (keyboardActiveCount !== 1) throw new Error("Keyboard Active filter did not show the active task");
  if (keyboardCompletedCount !== 0) throw new Error("Keyboard Completed filter should be empty before completion");
  if (keyboardCompletedSummary !== expectedKeyboardSummary) throw new Error("Keyboard completion did not update the task summary");
  await save("keyboard-workflow");
  snapshots["keyboard-workflow"].interactionResults = {
    firstFocus, keyboardActiveCount, keyboardCompletedCount, keyboardCompletedSummary,
    keyboardDeleteSucceeded: true,
    requests: [...apiLog[name]]
  };

  // Run pointer workflow separately for full visual-state comparison.
  await input.fill("Prepare release notes");
  await page.getByRole("button", { name: "Add task" }).click();
  await page.getByText("Prepare release notes").waitFor();
  await save("one-active");
  const checkbox = page.getByRole("checkbox", { name: "Complete Prepare release notes" });
  const pointerCompleteResponse = page.waitForResponse(candidate =>
    candidate.url().includes("/api/tasks/") && candidate.request().method() === "PATCH"
  );
  await checkbox.check();
  await pointerCompleteResponse;
  await page.waitForFunction(() => document.querySelector("#summary, #meta")?.textContent === "1 task · 0 active" || document.querySelector("#summary, #meta")?.textContent === "1 tasks · 0 active");
  await save("completed");
  await page.getByRole("button", { name: "Active", exact: true }).click();
  await save("active-filter-empty");
  await page.getByRole("button", { name: "Completed", exact: true }).click();
  await save("completed-filter");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await save("all-filter");
  const pointerDeleteResponse = page.waitForResponse(candidate =>
    candidate.url().includes("/api/tasks/") && candidate.request().method() === "DELETE"
  );
  await page.getByRole("button", { name: "Delete Prepare release notes" }).click();
  await pointerDeleteResponse;
  await page.getByText("Prepare release notes", { exact: true }).waitFor({ state: "detached" });
  await page.waitForFunction(() => document.querySelector("#summary, #meta")?.textContent === "0 tasks · 0 active");
  await save("deleted");

  // Probe behaviour, candidate business rules, and runtime data boundaries.
  // These are observations of this fixture and its deterministic adapter, not production-service claims.
  await page.reload();
  const probeStart = apiLog[name].length;
  async function createProbeTask(value) {
    const title = value.trim();
    const existingCount = await page.getByText(title, { exact: true }).count();
    await input.fill(value);
    const response = page.waitForResponse(candidate =>
      candidate.url().includes("/api/tasks") && candidate.request().method() === "POST"
    );
    await page.getByRole("button", { name: "Add task" }).click();
    await response;
    await page.waitForFunction(({ expectedTitle, expectedCount }) => {
      const rows = [...document.querySelectorAll("#task-list li, #items li")];
      return rows.filter(row => row.querySelector("span")?.textContent === expectedTitle).length >= expectedCount;
    }, { expectedTitle: title, expectedCount: existingCount + 1 });
  }

  await createProbeTask("  Trim boundary  ");
  const trimPost = apiLog[name].slice(probeStart).find(event => event.method === "POST" && event.request?.title === "Trim boundary");
  const trimResult = {
    submitted: "  Trim boundary  ",
    renderedText: await page.getByText("Trim boundary", { exact: true }).count(),
    apiRequestTitle: trimPost?.request?.title ?? null,
    responseRecord: trimPost?.response?.body ?? null
  };

  await createProbeTask("Duplicate title");
  await createProbeTask("Duplicate title");
  const duplicateCount = await page.getByText("Duplicate title", { exact: true }).count();

  const htmlLikeTitle = "Safe <img src=x onerror=alert(1)> & 東京";
  await createProbeTask(htmlLikeTitle);
  const htmlLikeResult = {
    exactTextRendered: await page.getByText(htmlLikeTitle, { exact: true }).count(),
    injectedImageCount: await page.locator("#task-list img, #items img").count()
  };

  const longTitle = "L".repeat(512);
  await createProbeTask(longTitle);
  const longTitleResult = {
    submittedLength: longTitle.length,
    renderedExactMatchCount: await page.getByText(longTitle, { exact: true }).count()
  };
  const initialProbeRecords = apiLog[name].slice(probeStart).filter(event => event.method === "POST");
  const initialIds = initialProbeRecords.map(event => event.response?.body?.id).filter(Boolean);

  // Reload isolates the state-count truth table from the preceding title probes.
  await page.reload();
  const matrixStart = apiLog[name].length;
  await createProbeTask("Matrix active one");
  await createProbeTask("Matrix active two");
  await createProbeTask("Matrix completed");
  const matrixCheckbox = page.getByRole("checkbox", { name: "Complete Matrix completed" });
  const completeResponse = page.waitForResponse(candidate =>
    candidate.url().includes("/api/tasks/") && candidate.request().method() === "PATCH"
  );
  await matrixCheckbox.check();
  await completeResponse;
  await page.waitForFunction(() => document.querySelector("#summary, #meta")?.textContent === "3 tasks · 2 active");
  const afterComplete = {
    total: await page.locator("li").count(),
    summary: await page.locator("#summary, #meta").innerText()
  };
  await page.getByRole("button", { name: "Active", exact: true }).click();
  const activeFilterCount = await page.locator("li").count();
  await page.getByRole("button", { name: "Completed", exact: true }).click();
  const completedFilterCount = await page.locator("li").count();
  await page.getByRole("button", { name: "All", exact: true }).click();
  const uncompleteResponse = page.waitForResponse(candidate =>
    candidate.url().includes("/api/tasks/") && candidate.request().method() === "PATCH"
  );
  await matrixCheckbox.uncheck();
  await uncompleteResponse;
  await page.waitForFunction(() => document.querySelector("#summary, #meta")?.textContent === "3 tasks · 3 active");
  const afterToggleBack = await page.locator("#summary, #meta").innerText();
  const matrixPatch = apiLog[name].slice(matrixStart).filter(event => event.method === "PATCH").map(event => event.response?.body);
  const matrixDeleteResults = [];
  while (await page.locator('button[aria-label^="Delete Matrix"]').count()) {
    const beforeDeleteCount = await page.locator('button[aria-label^="Delete Matrix"]').count();
    const deleteResponse = page.waitForResponse(candidate =>
      candidate.url().includes("/api/tasks/") && candidate.request().method() === "DELETE"
    );
    await page.locator('button[aria-label^="Delete Matrix"]').first().click();
    await deleteResponse;
    await page.waitForFunction(expected => document.querySelectorAll('button[aria-label^="Delete Matrix"]').length === expected, beforeDeleteCount - 1);
    matrixDeleteResults.push("deleted");
  }
  const matrixFinalSummary = await page.locator("#summary, #meta").innerText();

  const probeResults = {
    titleNormalization: trimResult,
    duplicateTitlesAccepted: duplicateCount === 2,
    duplicateTitleCount: duplicateCount,
    htmlLikeTitle: htmlLikeResult,
    longTitle: longTitleResult,
    observedPostIdentifiers: initialIds,
    identifiersUniqueWithinProbe: new Set(initialIds).size === initialIds.length,
    mixedTaskTruthTable: {
      afterCompletingOne: afterComplete,
      activeFilterCount,
      completedFilterCount,
      afterTogglingBack: afterToggleBack,
      expectedTotal: 3,
      expectedActiveAfterComplete: 2,
      expectedCompletedFilter: 1
    },
    patchResponseSamples: matrixPatch,
    matrixDeleteOperations: matrixDeleteResults.length,
    finalSummaryAfterDelete: matrixFinalSummary
  };
  if (trimResult.apiRequestTitle !== "Trim boundary") throw new Error("Leading/trailing whitespace normalization did not match the observed rule");
  if (duplicateCount !== 2) throw new Error("Duplicate-title probe did not preserve both records");
  if (htmlLikeResult.exactTextRendered !== 1 || htmlLikeResult.injectedImageCount !== 0) throw new Error("HTML-like title was not rendered as literal text");
  if (longTitleResult.renderedExactMatchCount !== 1) throw new Error("Long title was not preserved");
  if (activeFilterCount !== 2 || completedFilterCount !== 1) throw new Error("Mixed-task filter truth table did not match");
  if (afterComplete.summary !== "3 tasks · 2 active") throw new Error("Unexpected summary after completing one of three tasks");
  if (afterToggleBack !== "3 tasks · 3 active") throw new Error("Completion toggle-back did not restore active count");
  if (matrixDeleteResults.length !== 3 || matrixFinalSummary !== "0 tasks · 0 active") throw new Error("Mixed-task deletion did not restore the empty state");
  await save("business-data-probes");
  snapshots["business-data-probes"].probeResults = probeResults;

  // Exercise responsive geometry and interaction presentation in the same browser environment.
  const responsiveResults = [];
  for (const viewport of [{ width: 320, height: 720 }, { width: 768, height: 900 }, { width: 1920, height: 1080 }]) {
    await page.setViewportSize(viewport);
    await save(`responsive-${viewport.width}`);
    const metrics = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
      appRect: (() => {
        const rect = document.querySelector("main").getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
      })(),
      filterRects: [...document.querySelectorAll("[data-filter]")].map(button => {
        const rect = button.getBoundingClientRect();
        return { label: button.textContent.trim(), x: rect.x, y: rect.y, width: rect.width, height: rect.height };
      })
    }));
    responsiveResults.push({ viewport, ...metrics });
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  await input.focus();
  await save("focus-input");
  await page.getByRole("button", { name: "Add task" }).hover();
  await save("hover-add-button");
  await page.emulateMedia({ colorScheme: "dark" });
  await save("dark-color-scheme");
  await page.emulateMedia({ colorScheme: "light" });
  const interactionPresentation = {
    focusedInput: await page.locator("#task-input, #title").evaluate(el => el === document.activeElement),
    hoveredButton: await page.getByRole("button", { name: "Add task" }).evaluate(el => el.matches(":hover")),
    disabledControlCount: await page.locator("button:disabled, input:disabled").count(),
    responsiveResults
  };

  // Additional injection-shaped inputs test the actual DOM result, not only a text snapshot.
  const svgPayload = '"><svg onload="window.__softwareRulesXss = true"></svg>';
  const scriptPayload = "<script>window.__softwareRulesXss = true</script>";
  await createProbeTask(svgPayload);
  await createProbeTask(scriptPayload);
  const securityProbeResults = {
    svgPayloadExactTextCount: await page.getByText(svgPayload, { exact: true }).count(),
    scriptPayloadExactTextCount: await page.getByText(scriptPayload, { exact: true }).count(),
    injectedSvgCount: await page.locator("#task-list svg, #items svg").count(),
    injectedScriptCount: await page.locator("#task-list script, #items script").count(),
    injectedImageCount: await page.locator("#task-list img, #items img").count(),
    executedPayload: await page.evaluate(() => window.__softwareRulesXss === true)
  };
  if (securityProbeResults.svgPayloadExactTextCount !== 1 || securityProbeResults.scriptPayloadExactTextCount !== 1 ||
      securityProbeResults.injectedSvgCount !== 0 || securityProbeResults.injectedScriptCount !== 0 ||
      securityProbeResults.injectedImageCount !== 0 || securityProbeResults.executedPayload) {
    throw new Error("Injection-shaped task titles were not safely rendered as literal text");
  }

  // Record failure semantics for create, update, and delete, without implying that a recovery UI exists.
  const failureProbeStart = apiLog[name].length;
  const pageErrorStart = pageErrors[name].length;
  failNext = true;
  await input.fill("Failure probe");
  await page.getByRole("button", { name: "Add task" }).click();
  await page.waitForTimeout(100);
  const createFailureObserved = apiLog[name].slice(failureProbeStart).some(event => event.method === "POST" && event.response.status === 503);

  await createProbeTask("Update failure probe");
  const updateFailureCheckbox = page.getByRole("checkbox", { name: "Complete Update failure probe" });
  failNext = true;
  await updateFailureCheckbox.check();
  await page.waitForTimeout(100);
  const updateFailureObserved = apiLog[name].slice(failureProbeStart).some(event => event.method === "PATCH" && event.response.status === 503);
  const updateFailureDomChecked = await updateFailureCheckbox.isChecked();
  const updateFailureTaskCount = await page.getByText("Update failure probe", { exact: true }).count();

  failNext = true;
  await page.getByRole("button", { name: "Delete Update failure probe" }).click();
  await page.waitForTimeout(100);
  const deleteFailureObserved = apiLog[name].slice(failureProbeStart).some(event => event.method === "DELETE" && event.response.status === 503);
  const deleteFailureTaskCount = await page.getByText("Update failure probe", { exact: true }).count();
  const operationFailureProbes = {
    createFailureObserved,
    updateFailureObserved,
    updateFailureDomChecked,
    updateFailureTaskCount,
    deleteFailureObserved,
    deleteFailureTaskCount,
    pageErrors: pageErrors[name].slice(pageErrorStart)
  };
  if (!createFailureObserved || !updateFailureObserved || !deleteFailureObserved || updateFailureTaskCount !== 1 || deleteFailureTaskCount !== 1) {
    throw new Error("One or more create/update/delete failure outcomes were not observed as expected");
  }
  await save("api-failure");
  const result = {
    variant: name,
    environment: {
      browser: "Chromium", browserVersion: browser.version(),
      userAgent: await page.evaluate(() => navigator.userAgent),
      platform: await page.evaluate(() => navigator.platform),
      language: await page.evaluate(() => navigator.language),
      devicePixelRatio: await page.evaluate(() => window.devicePixelRatio),
      viewport: page.viewportSize(),
      colorScheme: await page.evaluate(() => matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
      loadedFonts: await page.evaluate(() => [...document.fonts].map(font => ({ family: font.family, status: font.status, weight: font.weight, style: font.style }))),
      performance: await page.evaluate(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        return {
          navigation: navigation ? {
            duration: navigation.duration, domContentLoadedEventEnd: navigation.domContentLoadedEventEnd,
            loadEventEnd: navigation.loadEventEnd, responseStart: navigation.responseStart,
            transferSize: navigation.transferSize, encodedBodySize: navigation.encodedBodySize
          } : null,
          paint: performance.getEntriesByType("paint").map(entry => ({ name: entry.name, startTime: entry.startTime, duration: entry.duration })),
          resourceCount: performance.getEntriesByType("resource").length
        };
      })
    },
    snapshots, businessDataProbes: snapshots["business-data-probes"]?.probeResults ?? null,
    responsiveResults, interactionPresentation, securityProbeResults, operationFailureProbes,
    apiEvents: apiLog[name], pageErrors: pageErrors[name],
    failureObservation: {
      failedResponses: apiLog[name].filter(event => event.response.status === 503),
      visibleErrorText: await page.locator('[role="alert"], [aria-live="assertive"]').allInnerTexts(),
      note: "The implementation does not render a user-facing error or recovery control for rejected create/update/delete requests; failed requests and resulting DOM/page-error states are retained."
    }
  };
  await fs.writeFile(path.join(output, `${name}.capture.json`), JSON.stringify(result, null, 2));
  await page.close();
  return result;
}

try {
  for (const name of Object.keys(variants)) captures[name] = await runVariant(name);
  if (JSON.stringify(apiLog.reference) !== JSON.stringify(apiLog.independent)) {
    throw new Error("Reference and independent API request/response traces differ");
  }
  if (JSON.stringify(pageErrors.reference) !== JSON.stringify(pageErrors.independent)) {
    throw new Error("Reference and independent runtime error outcomes differ");
  }

  const comparison = [];
  for (const state of ["empty", "one-active", "completed", "active-filter-empty", "completed-filter", "all-filter", "deleted", "responsive-320", "responsive-768", "responsive-1920", "focus-input", "hover-add-button", "dark-color-scheme"]) {
    const a = PNG.sync.read(await fs.readFile(path.join(output, `reference-${state}.png`)));
    const b = PNG.sync.read(await fs.readFile(path.join(output, `independent-${state}.png`)));
    const diff = new PNG({ width: a.width, height: a.height });
    const pixels = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
    await fs.writeFile(path.join(output, `baseline-${state}-diff.png`), PNG.sync.write(diff));
    comparison.push({ state, width: a.width, height: a.height, differingPixels: pixels, totalPixels: a.width * a.height, exactPixelMatch: pixels === 0 });
    if (pixels !== 0) throw new Error(`Baseline pixel mismatch in state "${state}": ${pixels} pixels`);
  }
  const mutated = PNG.sync.read(await fs.readFile(path.join(output, "mutated-one-active.png")));
  const reference = PNG.sync.read(await fs.readFile(path.join(output, "reference-one-active.png")));
  const mutationDiff = pixelmatch(reference.data, mutated.data, new PNG({ width: reference.width, height: reference.height }).data, reference.width, reference.height, { threshold: 0.1 });
  if (mutationDiff === 0) throw new Error("Expected deliberate mutation to produce a visual mismatch, but screenshots were identical.");

  await fs.writeFile(path.join(output, "comparison.json"), JSON.stringify({
    environment: {
      browser: "Chromium via Playwright", browserVersion: browser.version(),
      viewport: "1280x800 CSS px", deviceScaleFactor: 1,
      hostPlatform: process.platform, nodeVersion: process.version
    },
    baselinePixelComparisons: comparison,
    deliberateMutation: { state: "one-active", differingPixels: mutationDiff, expectedDifference: "singular/plural task summary" },
    scopeLimitations: [
      "This run captures the declared Task Board fixture and listed interaction states only; it does not prove completeness for arbitrary software.",
      "Computed style and geometry are browser/OS/font-rendering dependent; portability requires recording the rendering environment.",
      "The API is a deterministic in-memory route adapter, not production network, server, database, authentication, or durable persistence.",
      "Failure behavior is captured as observed, including the absence of a rendered recovery UI."
    ]
  }, null, 2));
  console.log(JSON.stringify({ baselinePixelComparisons: comparison, mutationDifferingPixels: mutationDiff }));
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}

</file>

<file path="conformance/validation/README.md">
# Schema and comparison validation

The suite uses Ajv 8 with JSON Schema Draft 2020-12 and `ajv-formats`.

From the repository root:

```sh
npm install --prefix conformance/validation
npm run validate --prefix conformance/validation
npm run test:completeness --prefix conformance/validation
```

The completeness unit test covers all combinations of complete, incomplete, and undetermined capture states, checks their required combined result, and prevents faithful-replication claims when either side is incomplete or undetermined. The runner registers all versioned schemas, validates capture fixtures against `schemas/v1/capture.schema.json`, and validates comparison-report fixtures against `schemas/v1/comparison-report.schema.json`. It also checks that each comparison's combined replication-completeness result agrees with the two capture statuses. Files in each `valid/` directory must pass; files in each `invalid/` directory must fail.

Validation checks structural constraints only. It does not resolve cross-record references, prove evidence authenticity, validate semantic alignment, or recalculate comparison results. Replication-completeness consistency is checked, but the validator cannot prove that the property inventory itself is exhaustive; that requires review of the declared scope and facet requirements.

</file>

<file path="conformance/validation/completeness.mjs">
export function validateComparisonCompleteness(report) {
  const errors = [];
  const completeness = report.replicationCompleteness;
  if (!completeness) return ["replicationCompleteness is required"];
  const { referenceStatus, implementationStatus, result } = completeness;
  const statuses = ["complete", "incomplete", "undetermined"];
  if (!statuses.includes(referenceStatus) || !statuses.includes(implementationStatus)) {
    errors.push("replicationCompleteness statuses must be complete, incomplete, or undetermined");
    return errors;
  }
  let expected;
  if (referenceStatus === "undetermined" || implementationStatus === "undetermined") expected = "undetermined";
  else if (referenceStatus === "incomplete" && implementationStatus === "incomplete") expected = "incomplete-both";
  else if (referenceStatus === "incomplete") expected = "incomplete-reference";
  else if (implementationStatus === "incomplete") expected = "incomplete-implementation";
  else expected = "complete-both";
  if (result !== expected) errors.push(`replicationCompleteness.result must be "${expected}" for the two capture statuses, received "${result}"`);
  if (expected !== "complete-both" && /faithful replication (?:is|has been) (?:established|supported)|complete equivalence (?:is|has been) (?:established|supported)/i.test(report.conclusion?.statement ?? "")) {
    errors.push("conclusion: cannot claim faithful replication or complete equivalence while either capture is incomplete or undetermined");
  }
  return errors;
}

</file>

<file path="conformance/validation/validate.mjs">
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { validateComparisonCompleteness } from "./completeness.mjs";

const root = path.resolve("../../schemas/v1");
const comparisonRoot = path.resolve("../../comparison/examples");
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);

function loadJson(file) { return JSON.parse(fs.readFileSync(file, "utf8")); }
function registerTree(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) registerTree(full);
    else if (entry.name.endsWith(".schema.json")) ajv.addSchema(loadJson(full));
  }
}
registerTree(root);


const suites = [
 {name:"capture",schema:loadJson(path.join(root,"capture.schema.json")),fixtures:path.join(root,"fixtures")},
 {name:"comparison",schema:loadJson(path.join(root,"comparison-report.schema.json")),fixtures:comparisonRoot}
];
let failed=false;
for(const suite of suites){
 const validate=ajv.getSchema(suite.schema.$id)??ajv.compile(suite.schema);
 for(const category of ["valid","invalid"]){
  const dir=path.join(suite.fixtures,category);
  if(!fs.existsSync(dir)) continue;
  for(const name of fs.readdirSync(dir).filter(n=>n.endsWith(".json")).sort()){
   const data=loadJson(path.join(dir,name));
   const schemaPass=Boolean(validate(data));
   const semanticErrors=suite.name==="comparison" && schemaPass ? validateComparisonCompleteness(data) : [];
   const pass=schemaPass && semanticErrors.length===0;
   const expected=category==="valid",ok=pass===expected;
   console.log(`${ok?"PASS":"FAIL"} ${suite.name}/${category}/${name} (expected ${expected?"valid":"invalid"}, got ${pass?"valid":"invalid"})`);
   if(!ok){
    failed=true;
    for(const error of validate.errors??[]) console.error(`  ${error.instancePath||"/"}: ${error.message}`);
    for(const error of semanticErrors) console.error(`  semantic: ${error}`);
   }
  }
 }
}
if(failed)process.exit(1);

</file>

<file path="conformance/integrity/README.md">
# Cross-record integrity validation

**Maturity:** Draft — Software Rules specification 0.3.0

JSON Schema validates each record's local shape. It cannot establish that IDs referenced by one record exist elsewhere in the same capture. This validator checks that graph-level layer.

## Run

```sh
node conformance/integrity/test.mjs
node conformance/integrity/validate-integrity.mjs path/to/capture.json
```

## Checks

- Duplicate scenario, execution, observation, and evidence IDs.
- Execution → scenario and target references.
- Observation → target, execution, and evidence references.
- Observation target consistency with its linked execution.
- Runtime rule → supporting, qualifying, and contradicting observations.
- Source-derived rule → source evidence.
- Coverage → scenario and execution references.
- Replication property inventory IDs are unique and facets are declared.
- Captured/partial properties link to existing observations and evidence; inventory evidence must also be attached to at least one of that property's linked observations.
- A property marked captured must have at least one observed linked record with runtime-class evidence and must not rely only on an observation explicitly marked partial.
- These checks improve machine-verifiable evidence linkage, but do not prove semantic sufficiency, exhaustive probing, or inventory completeness.
- Completeness status is checked against every required inventory property; a capture cannot claim `complete` while a required property is partial, unobserved, unknown, unavailable, conflicting, or source-inferred.
- This is a structural/reference check only. It does not establish that the linked evidence actually proves the property, that the observation is sufficiently comprehensive, or that the inventory is exhaustive.

This validator checks consistency of the declared inventory. It cannot prove that the inventory itself lists every property needed to reproduce the target; that requires scope review and facet/domain expertise.

## Boundaries

This is not a JSON Schema replacement. Run schema validation first, then this validator. It does not verify evidence authenticity, source revision reachability, semantic alignment between captures, contract correctness, or comparison result correctness. Human review is still required to determine whether evidence actually establishes the proposition and whether the inventory is exhaustive. It also does not infer missing references: unresolved links are errors, not implicit absence.

</file>

<file path="conformance/integrity/validate-integrity.mjs">
import fs from "node:fs";

export function validateCapture(capture) {
  const errors = [];
  const index = (items, key) => new Map((items ?? []).map((item) => [item[key], item]));
  const scenarios = index(capture.scenarios, "scenarioId");
  const executions = index(capture.executions, "executionId");
  const observations = index(capture.observations, "observationId");
  const evidence = index(capture.evidence, "evidenceId");
  const targets = new Set([capture.target?.targetId].filter(Boolean));
  const ref = (exists, value, path, kind) => { if (!exists) errors.push(`${path}: unresolved ${kind} reference "${value}"`); };
  for (const [name, items, key] of [["scenarios",capture.scenarios,"scenarioId"],["executions",capture.executions,"executionId"],["observations",capture.observations,"observationId"],["evidence",capture.evidence,"evidenceId"]]) {
    const seen = new Set();
    for (const [i,item] of (items ?? []).entries()) { if (seen.has(item[key])) errors.push(`${name}[${i}].${key}: duplicate identifier "${item[key]}"`); seen.add(item[key]); }
  }
  for (const [i,e] of (capture.executions ?? []).entries()) { ref(scenarios.has(e.scenarioId),e.scenarioId,`executions[${i}].scenarioId`,"scenario"); ref(targets.has(e.targetId),e.targetId,`executions[${i}].targetId`,"target"); }
  for (const [i,o] of (capture.observations ?? []).entries()) {
    ref(targets.has(o.targetId),o.targetId,`observations[${i}].targetId`,"target");
    if (o.executionId) { ref(executions.has(o.executionId),o.executionId,`observations[${i}].executionId`,"execution"); const e=executions.get(o.executionId); if (e && e.targetId!==o.targetId) errors.push(`observations[${i}]: targetId differs from linked execution`); }
    for (const id of o.evidenceRefs ?? []) ref(evidence.has(id),id,`observations[${i}].evidenceRefs`,"evidence");
  }
  for (const [i,r] of (capture.runtimeRules ?? []).entries()) for (const field of ["supportingObservationIds","qualifyingObservationIds","contradictingObservationIds"]) for (const id of r[field] ?? []) ref(observations.has(id),id,`runtimeRules[${i}].${field}`,"observation");
  for (const [i,r] of (capture.sourceRules ?? []).entries()) for (const id of r.sourceEvidenceRefs ?? []) ref(evidence.has(id),id,`sourceRules[${i}].sourceEvidenceRefs`,"evidence");
  for (const [i,c] of (capture.coverage ?? []).entries()) { for (const id of c.scenarioIds ?? []) ref(scenarios.has(id),id,`coverage[${i}].scenarioIds`,"scenario"); for (const id of c.executionIds ?? []) ref(executions.has(id),id,`coverage[${i}].executionIds`,"execution"); }

  // Replication completeness is evaluated against the declared property inventory,
  // not inferred from the count of observations or successful comparisons.
  const scope = capture.replicationScope;
  if (!scope || !Array.isArray(scope.propertyInventory) || scope.propertyInventory.length === 0) {
    errors.push("replicationScope.propertyInventory: a non-empty declared replication property inventory is required");
  } else {
    const seenProperties = new Set();
    const blocking = new Set(["partial","not-observed","unknown","unavailable","conflicting","source-inferred"]);
    let unresolvedRequired = false;
    for (const [i,property] of scope.propertyInventory.entries()) {
      const path = `replicationScope.propertyInventory[${i}]`;
      if (seenProperties.has(property.propertyId)) errors.push(`${path}.propertyId: duplicate identifier "${property.propertyId}"`);
      seenProperties.add(property.propertyId);
      if (!(scope.facets ?? []).includes(property.facet)) errors.push(`${path}.facet: facet "${property.facet}" is not declared in replicationScope.facets`);
      const obsRefs = property.observationRefs ?? [];
      const evidenceRefs = property.evidenceRefs ?? [];
      for (const id of obsRefs) ref(observations.has(id),id,`${path}.observationRefs`,"observation");
      for (const id of evidenceRefs) ref(evidence.has(id),id,`${path}.evidenceRefs`,"evidence");
      if (["captured","partial"].includes(property.status)) {
        if (obsRefs.length === 0) errors.push(`${path}: ${property.status} property requires observationRefs`);
        if (evidenceRefs.length === 0) errors.push(`${path}: ${property.status} property requires evidenceRefs`);
      }
      const linkedObservations = obsRefs.map(id => observations.get(id)).filter(Boolean);
      const evidenceLinkedByObservations = new Set();
      for (const id of obsRefs) {
        const observation = observations.get(id);
        if (observation && observation.facet !== property.facet) errors.push(`${path}: observation "${id}" belongs to facet "${observation.facet}", not "${property.facet}"`);
        if (observation) for (const evidenceId of observation.evidenceRefs ?? []) evidenceLinkedByObservations.add(evidenceId);
        if (property.status === "captured" && observation && observation.status !== "observed") errors.push(`${path}: captured property references non-observed observation "${id}"`);
      }
      for (const id of evidenceRefs) {
        const evidenceRecord = evidence.get(id);
        if (property.status === "source-inferred") {
          if (evidenceRecord && evidenceRecord.evidenceClass !== "source-artifact") {
            errors.push(`${path}: source-inferred property must reference source-artifact evidence, not "${evidenceRecord.evidenceClass}"`);
          }
        } else if (!evidenceLinkedByObservations.has(id)) {
          errors.push(`${path}: evidence "${id}" is not attached to any observation linked by this property`);
        }
      }
      if (property.status === "captured") {
        const hasAdequateRuntimeObservation = linkedObservations.some(observation =>
          observation.status === "observed" &&
          observation.payload?.completeness?.status !== "partial" &&
          (observation.evidenceRefs ?? []).some(id => evidence.get(id)?.evidenceClass === "runtime")
        );
        if (!hasAdequateRuntimeObservation) errors.push(`${path}: captured property requires at least one observed record linked to runtime evidence and not explicitly marked partial`);
      }
      if (property.requirement === "required" && blocking.has(property.status)) unresolvedRequired = true;
      if (property.requirement === "required" && property.status === "excluded") errors.push(`${path}: required property cannot be excluded from the declared replication scope`);
      if (property.requirement === "required" && property.status === "not-applicable" && !property.rationale) errors.push(`${path}: required not-applicable property needs a rationale`);
    }
    const declared = scope.completeness?.status;
    const expected = unresolvedRequired ? "incomplete" : "complete";
    if (declared === "complete" && unresolvedRequired) errors.push("replicationScope.completeness.status: cannot be complete while required inventory properties are unresolved");
    if (declared === "incomplete" && !unresolvedRequired) errors.push("replicationScope.completeness.status: marked incomplete but no required inventory property is unresolved");
    if (declared === "undetermined" && !unresolvedRequired) errors.push("replicationScope.completeness.status: undetermined requires an unresolved inventory assessment or an explicitly incomplete inventory definition");
    if (!["complete","incomplete","undetermined"].includes(declared)) errors.push("replicationScope.completeness.status: missing or invalid completeness status");
  }
  return errors;
}
if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) { const file=process.argv[2]; if (!file) { console.error("Usage: node validate-integrity.mjs <capture.json>"); process.exit(2); } const errors=validateCapture(JSON.parse(fs.readFileSync(file,"utf8"))); if (errors.length) { console.error(errors.map(e=>`FAIL ${e}`).join("\n")); process.exit(1); } console.log(`PASS cross-record integrity and replication inventory: ${file}`); }

</file>

<file path="conformance/validation/validate-skill.mjs">
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const skillPath = path.join(root, "skills/software-rules/SKILL.md");
const bundlePath = path.join(root, "SOFTWARE-RULES-REPOMIX.md");
const skill = fs.readFileSync(skillPath, "utf8");
const bundle = fs.readFileSync(bundlePath, "utf8");
const errors = [];

function requireCondition(condition, message) {
  if (!condition) errors.push(message);
}

const facetPrompts = [
  "Interface", "Behaviour", "Business rules", "Data", "Persistence", "API",
  "Messaging", "Identity and authentication", "Authorization and permissions",
  "Security controls", "Background processing", "Errors and recovery",
  "Integrations", "Configuration", "Performance and resource behaviour",
];

requireCondition(
  skill.includes("## 2. Software Rules is the only system"),
  "Skill must explicitly establish Software Rules as the sole active system",
);
requireCondition(
  skill.includes("### 6.9 Facet-by-facet inventory prompts"),
  "Skill is missing the facet-by-facet inventory section",
);
for (const [index, facet] of facetPrompts.entries()) {
  requireCondition(
    skill.includes(`${index + 1}. **${facet}**`),
    `Skill is missing the ${facet} facet inventory prompt`,
  );
}
requireCondition(
  !/Runtime Parity is retained as a useful capability|line-by-line legacy audit remains pending|original uploaded Runtime Parity RepoMix still requires/i.test(skill),
  "Skill contains a superseded Runtime Parity dependency or audit requirement",
);

const manifestMatch = bundle.match(/<source_files>\s*([\s\S]*?)\s*<\/source_files>/);
requireCondition(Boolean(manifestMatch), "RepoMix source manifest is missing");
const manifestPaths = manifestMatch
  ? [...manifestMatch[1].matchAll(/<file>([^<]+)<\/file>/g)].map((match) => match[1])
  : [];
const embeddedFilesSection = bundle.match(/<files>\s*([\s\S]*?)\s*<\/files>/);
const blockTagPattern = "^" + "<file path=" + '"([^"]+)"' + ">$";
const bundlePaths = embeddedFilesSection
  ? [...embeddedFilesSection[1].matchAll(new RegExp(blockTagPattern, "gm"))].map((match) => match[1])
  : [];
requireCondition(manifestPaths.length > 0, "RepoMix source manifest is empty");
requireCondition(
  manifestPaths.length === bundlePaths.length,
  `Manifest has ${manifestPaths.length} files but RepoMix contains ${bundlePaths.length} file blocks; unexpected tags: ${bundlePaths.filter((item) => !manifestPaths.includes(item)).join(", ")}`,
);
requireCondition(
  new Set(manifestPaths).size === manifestPaths.length,
  "RepoMix source manifest contains duplicate paths",
);
requireCondition(
  new Set(bundlePaths).size === bundlePaths.length,
  "RepoMix contains duplicate source-file blocks",
);
requireCondition(
  manifestPaths.every((sourcePath) => bundlePaths.includes(sourcePath)),
  "One or more manifest paths do not have a matching embedded source block",
);

function readEmbeddedFile(sourcePath) {
  const opening = "<file path=" + JSON.stringify(sourcePath) + ">\n";
  const start = bundle.indexOf(opening);
  if (start < 0) return null;
  const bodyStart = start + opening.length;
  const end = bundle.indexOf("\n</file>", bodyStart);
  if (end < 0) return null;
  return bundle.slice(bodyStart, end);
}

for (const sourcePath of manifestPaths) {
  const body = readEmbeddedFile(sourcePath);
  requireCondition(body !== null, `Could not extract embedded source: ${sourcePath}`);
  if (body !== null && sourcePath.endsWith(".schema.json")) {
    try {
      JSON.parse(body);
    } catch (error) {
      errors.push(`Embedded JSON schema is invalid (${sourcePath}): ${error.message}`);
    }
  }
}

requireCondition(
  readEmbeddedFile("skills/software-rules/SKILL.md")?.trimEnd() === skill.trimEnd(),
  "RepoMix skill copy is stale; regenerate the bundle from the current SKILL.md",
);
requireCondition(
  Boolean(bundle.match(/<bundle_note>[\s\S]*?Runtime Parity is not an active system or dependency[\s\S]*?<\/bundle_note>/)),
  "RepoMix bundle note must identify the current Software Rules-only direction",
);

const schemaCount = manifestPaths.filter((sourcePath) => sourcePath.endsWith(".schema.json")).length;
requireCondition(schemaCount === 19, `Expected 19 embedded JSON schemas; found ${schemaCount}`);

if (errors.length) {
  console.error(errors.map((error) => `FAIL ${error}`).join("\n"));
  process.exit(1);
}

console.log(`PASS Software Rules skill and RepoMix: ${facetPrompts.length} facets, ${manifestPaths.length} files, ${schemaCount} JSON schemas`);
</file>
</files>
