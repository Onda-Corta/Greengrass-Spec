# ADR-029: The Modular Monolith

**Status:** Accepted
**Date:** 2026-12-16
**Sources:** the architecture review of 2026-12-11 and its check against the code (2026-12-15), recorded in `Onda-Corta/core-frame` `docs/plans/production-beta-v1.md` (§ What the review overrides, § Decisions); `design/architecture/system.md`; `decisions/001-platform-architecture.md`, `decisions/019-central-services-and-metered-billing.md`, `decisions/022-core-modules-and-lanes.md`, `decisions/024-event-bus-as-federation.md`, `decisions/025-identity-per-client.md`; the Core spec (`Onda-Corta/Greengrass-Core`) § 1, § 3, § 7, § 8, § 17

## Context

On 2026-12-11 an outside architecture review read the demos that run at core.ondacorta.net and the spec behind them. Its findings about the demos were checked against the code on 2026-12-15: one shared password in front of every tool, no authentication of the tools' own, an API that returns any client's data to whoever names the client, a client added by forking a repository. Those are demo problems and are fixed in the demos.

The review also said how the production platform should be built, and there it disagrees with the corpus. The corpus describes modules by their manifests ([ADR-022 § The module contract](022-core-modules-and-lanes.md#the-module-contract)) and never says what shape the code takes. It isolates clients by giving each one a complete instance, with its own identity service ([ADR-025](025-identity-per-client.md)), and it picks a stack of separate services: Redis, Meilisearch, NATS JetStream, Kubernetes ([system.md § Technology Stack](../design/architecture/system.md#technology-stack)). The review proposes one codebase served by one web server, each tool a module inside it, with tenants as records in one PostgreSQL and the same code deployable in three ways.

On 2026-12-15 Pablo decided that the review overrides the Core spec and the ADRs where they conflict, and that where the review says nothing the spec stands. The same day he decided the questions the review left open: how many deployments the beta runs, the frameworks, the internal API, the events transport, the monitor's capture. On 2026-12-16 he decided the inference provider and the residency rule, and put the host under evaluation. This ADR records the review's architecture and those decisions in the corpus, and amends the ADRs it conflicts with.

What the spec still governs, because the review says nothing about it: TypeScript on Node.js; SvelteKit with server-side rendering; one model router per deployment, under the client's provider policy, with BYOM ([spec/harness.md](../spec/harness.md)); passkeys first ([ADR-016](016-cross-cutting-resolutions.md)); S3-compatible storage; the security and compliance specs; what the MVP contains.

| Item | Standing |
|---|---|
| One codebase, one web server, tools as modules | Decided (the review, in force by Pablo's decision of 2026-12-15) |
| Tenants as records; three deployment targets | Decided (the review) |
| One deployment per client in the beta | Decided (Pablo, 2026-12-15) |
| The accounts module | Decided (the review) |
| Access checked on the server | Decided (the review) |
| The persistence module | Decided (the review) |
| The internal API as JSON-RPC 2.0 at `/rpc` | Decided (Pablo, 2026-12-15) |
| PostgreSQL for data, jobs, cache, search and settings; S3-compatible files | Decided (the review) |
| Clients as data | Decided (the review) |
| Three processes that scale separately | Decided (the review) |
| OpenTofu or Terraform plus Ansible, in the same repository | Decided (the review) |
| Hono for the APIs and SvelteKit for the screens, in one Node server | Decided (Pablo, 2026-12-15) |
| Events: an outbox, and the bus over HTTPS; no NATS | Decided (Pablo, 2026-12-15), beyond the review |
| Inference: OpenRouter now, Nous Portal later, BYOM per client | Decided (Pablo, 2026-12-16), beyond the review |
| The monitor's capture as a central service | Decided (Pablo, 2026-12-15), beyond the review |
| Residency: a jurisdiction the client chooses, by default the EU | Decided (Pablo, 2026-12-16), beyond the review |
| The host | Open (Green Mini under evaluation) |

### Conflicts this ADR resolves

1. **[ADR-001 § Affiliation over monolithic multi-tenancy](001-platform-architecture.md#affiliation-over-monolithic-multi-tenancy)** rejects a shared system in which organizations are subdivisions. The review makes tenants records in one codebase that can run as one shared deployment. Resolved: superseded. Sovereignty now rests on tenant scoping in one place and on the choice of deployment target, not on separate instances by design. The governance it describes, organizations joined only by voluntary contracts, stands.
2. **[ADR-001 § Single-tenant architecture with tiered isolation](001-platform-architecture.md#single-tenant-architecture-with-tiered-isolation)** gives every tenant its own database and application instance and rejected logical isolation in a shared database. The review keeps both shapes as deployment targets, and the beta runs one deployment per client. Named, not resolved: the four isolation tiers and their mechanisms (containers on a shared cluster, a separate cluster, a separate cloud account) have not been mapped onto the three targets. REVISIT: map the tiers onto the deployment targets.
3. **[ADR-001 § Per-country data residency](001-platform-architecture.md#per-country-data-residency)** stores data in a country the tenant chooses, with GreenGrass running infrastructure in each target country. Resolved by Pablo's decision of 2026-12-16: data is stored in a jurisdiction the client chooses, by default the EU.
4. **[ADR-022 § Two lanes on one infrastructure](022-core-modules-and-lanes.md#two-lanes-on-one-infrastructure)** says each client runs its own instance. Resolved: a client is a tenant, and one deployment per client is how the beta runs, not what the architecture requires.
5. **[ADR-024 § Inside one organization: the event stream becomes the integration spine](024-event-bus-as-federation.md#inside-one-organization-the-event-stream-becomes-the-integration-spine)** and its NATS check. Resolved by Pablo's decision: the event stream is an outbox table in PostgreSQL, and the bus runs over HTTPS. NATS and its **Verify:** marker are dropped. Everything else ADR-024 decides stands.
6. **[ADR-025 § Each instance runs its own identity service and holds its own accounts](025-identity-per-client.md#each-instance-runs-its-own-identity-service-and-holds-its-own-accounts)**. Resolved: identity is the accounts module. While each client has its own deployment, an account still lives in one deployment only, so what ADR-025 gives up and removes is unchanged for the beta.
7. **[ADR-019 § Central services execute per tenant and retain nothing](019-central-services-and-metered-billing.md#central-services-execute-per-tenant-and-retain-nothing)** already allows a shared corpus built from public sources. The monitor's capture becomes one such service. Resolved: no conflict in substance; ADR-019 gains a note.
8. **[system.md § Technology Stack](../design/architecture/system.md#technology-stack)** names Redis, BullMQ or Graphile Worker, Meilisearch, NATS JetStream, Kubernetes and Terraform/OpenTofu. Resolved: the stack below replaces those rows; the rest stand.

## Decision

### One codebase, one server, modules

Decided (the review).

The product is one project in one repository, built and deployed by one pipeline. One web server serves it, and each tool (the Builder, Advocates, the monitors, Coalition Trust and the rest) is a module inside it. A module is code in the same project that calls the Core's modules through their TypeScript interfaces; it is not a separate service with its own deployment. The manifest of [ADR-022 § The module contract](022-core-modules-and-lanes.md#the-module-contract) still describes what a module adds, and enabling a module for a client is still a setting.

The repository is `Onda-Corta/Greengrass`. Pablo decided on 2026-12-16 that the name is the repository's only: the code, the interface and the documents keep "Core", and a name for the Core stays open.

### Tenants as records, and three deployment targets

Decided (the review). One deployment per client in the beta: Decided (Pablo, 2026-12-15).

A tenant is a record, and every other record is tied to a tenant. The same code runs in three ways:

- **One shared deployment** for several clients, with tenant scoping keeping them apart.
- **One deployment per client:** its own web server, workers, PostgreSQL and bucket.
- **A client's own infrastructure**, the self-hosted case.

The beta runs one deployment per client from the start. A scoping bug then can't cross clients, and each client's database and keys are its own. The code still carries the tenant and scopes by it everywhere, so a shared deployment stays possible later. The cost is operations: every deploy, migration, backup and alert runs once per client, so the infrastructure code and CI treat "all deployments" as the unit. Anything that crosses clients, Coalition Trust among them, crosses deployments over the bus (below). Not taken: one shared deployment; a shared beta with one per-client proof before 1.0.

### The accounts module

Decided (the review).

An accounts module in the Core owns tenants, users, roles and sessions. Every other module asks it who is asking and what they may see; no module keeps its own users or sessions. How a person signs in is unchanged: passkeys first and the fallbacks of [ADR-016](016-cross-cutting-resolutions.md), with session revocation and account recovery owned by this module.

### Access enforced on the server

Decided (the review).

Every request is checked on the server against the signed-in user and that user's roles. The browser never chooses whose data it sees: a tenant or client named in a request is checked against what the user may see, never taken as given.

### The persistence module and the internal API

The persistence module: Decided (the review). The internal API: Decided (Pablo, 2026-12-15).

One persistence module owns the PostgreSQL connection and is the only code that writes SQL. It is the single place for tenant scoping, access rules and the audit log. Modules call it through an async TypeScript interface. CI fails any SQL written outside it.

Processes outside the codebase reach the same operations through an internal API: **JSON-RPC 2.0 over HTTP at `/rpc`, one method per call in the persistence interface, with the dispatcher generated from the interface.** Each calling process has its own service credential, and every call is audited under it. The worker processes are part of the codebase, so they import the persistence module directly, with their own pooled connection; the module is still the only owner of SQL. The internal API serves the monitor's capture and summarizer pipeline (Python) and a separate renderer. This reads the review's "separate processes" as processes outside the codebase. Not taken: an internal REST API shaped like the public one; Hono's typed RPC.

### PostgreSQL for data, jobs, cache, search and settings

Decided (the review).

One PostgreSQL per deployment holds every record, each tied to a tenant. It also carries what the corpus gave to separate services:

| Need | Was | Now |
|---|---|---|
| Jobs | BullMQ on Redis, or Graphile Worker | A job-queue module in the Core, built on PostgreSQL |
| Cache | Redis | PostgreSQL |
| Search | Meilisearch or PostgreSQL full-text | PostgreSQL full-text search |
| Settings | (the demos: the visitor's browser storage) | PostgreSQL, per user and per tenant |

There is no Redis and no Meilisearch.

### Files in S3-compatible storage

Decided (the review; unchanged from the corpus).

Files live in S3-compatible object storage, the one store kept outside PostgreSQL. In a deployment per client, each client has its own bucket.

### Clients as data

Decided (the review).

A client's strategy, brand and settings are records in its tenant, added and edited without a developer. In the demos each client is a repository and a site; in the platform the client pack's format becomes the tenant's tables, and a tenant's team edits them in the product.

### Three processes

Decided (the review).

The web application, the workers and the database run as three processes that scale separately, on any cloud or on self-hosted infrastructure. The workers do the drafting, rendering, digests and schedules. Kubernetes is not required; it waits for the self-hosted package, if that needs it.

### Infrastructure as code

Decided (the review).

OpenTofu or Terraform plus Ansible, in the same repository as the code. One module creates a client's deployment with the client as its input; staging is made the same way. Where the host has no provisioning API, OpenTofu keeps what has one (DNS, object storage) and Ansible configures the servers.

### Hono and SvelteKit in one Node server

Decided (Pablo, 2026-12-15).

Hono serves the APIs: the public REST API at `/api/v1`, the internal API at `/rpc` and the channel webhooks. SvelteKit, with server-side rendering and progressive enhancement, serves the shell and every module's screens. Both run in one Node process. Both take a `Request` and return a `Response`, so the demos' handlers port with few changes, and the public API's OpenAPI documents are generated from its Zod schemas. Not taken: SvelteKit alone with `+server.ts` routes; Fastify with SvelteKit.

### Events: an outbox, and the bus over HTTPS

Decided (Pablo, 2026-12-15). This is Pablo's decision, not the review's: the review says nothing about the events transport.

Inside a deployment, the event stream is an outbox table in its PostgreSQL, written in the same transaction as the change it records. Between deployments, the bus runs over HTTPS. The export filter turns the outbox into signed batches encrypted under the contract's keys; the receiver pulls them by cursor (`GET /bus/v1/exports/<contract>?after=<cursor>`) into its import landing. There is no NATS.

Only the transport changes. Everything [ADR-024](024-event-bus-as-federation.md) decides stands: the export filter at the source, deny by default; the import landing that marks delivered events untrusted; the contract keys; schema versions declared per export; durable consumers. The **Verify:** marker on NATS's cross-account features is dropped, since NATS is no longer used. Not taken: NATS JetStream in every deployment from the start; the outbox now and NATS for the bus later.

### Inference providers behind the model router

Decided (Pablo, 2026-12-16). Beyond the review, which names no provider.

The model router of [spec/harness.md](../spec/harness.md) sends the platform's default model calls to **OpenRouter**, with zero data retention enforced, an allow-list of providers, and in-region routing in the EU. The EU routing comes with OpenRouter's Business plan, which is a spend Pablo approves; account and billing records may sit in the US. **Nous Portal** is added as a second provider once its data terms have been read. Each client keeps a **BYOM** slot: any OpenAI-compatible endpoint, a self-hosted one included, with its key in the deployment's key store. The client's provider policy by data class decides which data may go to which provider. The monitor's summarizer calls the router through the internal API, so its calls are metered and capped per client. Not taken: Nous Portal as the default; both providers from the start.

### The monitor's capture as a central service

Decided (Pablo, 2026-12-15). Beyond the review, which says only that capture keeps running separately and feeds its module.

Capture of broadcast media (`ffmpeg` writing segments to object storage) runs once for every client, as a central service in [ADR-019](019-central-services-and-metered-billing.md)'s sense: built from public sources, shared across clients, feeding each client's deployment. Transcription and summaries stay on the Mac mini that runs them today, which pulls the segments and catches up after an outage, so an outage delays the Broadcast Monitor instead of leaving gaps. Its cost is split as the settings plan decided: the neutral summary to the organization, each lens to its principal. Moving transcription off that machine is a later, separate step. Where capture runs depends on the host, below.

### Hosting and residency

Residency: Decided (Pablo, 2026-12-16). The host: Open.

A client's data is stored in a jurisdiction the client chooses, by default the EU. EU hosting is acceptable for Puerto Rican clients. Not taken: data in the client's own country by default; deciding per client.

The host is open. Green Mini, which rents dedicated Mac hardware in two data centres in the Netherlands, is under evaluation on its own, in a trial that measures a staging deployment, a point-in-time PostgreSQL restore, renders, transcription and cost. Whether it passes, and whether the platform runs natively on macOS or in Linux virtual machines on each Mac, is open until the trial reports. DigitalOcean, chosen on 2026-12-15, was dropped as the default on 2026-12-16 and is not being compared. OpenTofu plus Ansible stands whichever host is chosen.

### Housekeeping: amendment notes

This ADR adds a dated **Amended by** note at the top of [ADR-001](001-platform-architecture.md), [ADR-019](019-central-services-and-metered-billing.md), [ADR-022](022-core-modules-and-lanes.md), [ADR-024](024-event-bus-as-federation.md) and [ADR-025](025-identity-per-client.md). Their text below the notes stands as the record. [system.md § System Topology](../design/architecture/system.md#system-topology) and [§ Technology Stack](../design/architecture/system.md#technology-stack) point here.

## Consequences

**Benefits:**
- One place enforces tenant scoping, access rules and the audit log, and CI can check that nothing goes around it
- A client is added as data, without a repository or a developer
- PostgreSQL and object storage are the only stateful services to run, back up and secure
- The same code serves a shared deployment, a deployment per client and a self-hosted one
- The bus keeps every rule of ADR-024 and loses a dependency whose features were never confirmed

**Costs:**
- With one deployment per client, every deploy, migration, backup and alert runs once per client
- A scoping or access bug in the persistence module would reach every tenant in a shared deployment; the beta avoids that by deploying per client, not by design
- PostgreSQL full-text search is less forgiving of typos than Meilisearch
- OpenRouter's EU routing needs its Business plan, and its account records may sit in the US
- Running the host ourselves, if Green Mini passes, means running PostgreSQL's backups and restores ourselves

**Constraints:**
- No SQL outside the persistence module
- No request is served on a tenant or client the browser names without checking it against the signed-in user
- Every record carries its tenant, even while each client has its own deployment
- Cross-client flow is the bus and nothing else
- Model calls go through the router, under the client's provider policy

**Related ADRs:** [ADR-001](001-platform-architecture.md) (affiliation over monolithic multi-tenancy, superseded; tiers and residency amended), [ADR-016](016-cross-cutting-resolutions.md) (passkeys first; BYOM), [ADR-017](017-sharing-contract-trust-model.md) (the contract the bus carries), [ADR-018](018-ai-agent-posture.md) (the posture the router serves), [ADR-019](019-central-services-and-metered-billing.md) (capture as a central service), [ADR-022](022-core-modules-and-lanes.md) (modules; an instance per client, amended), [ADR-024](024-event-bus-as-federation.md) (the bus over HTTPS; NATS dropped), [ADR-025](025-identity-per-client.md) (identity in the accounts module)
