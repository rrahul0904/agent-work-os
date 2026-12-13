# Agent Work OS repository boundary

Agent Work OS is the orchestration and governance platform. This repository owns its control plane, shared agent-runtime interfaces, authorization and policy, work/task state, integrations, and product-agnostic orchestration.

## Product ownership rules

- Every independent product has its own GitHub repository. Its application code, product-specific tests, build and deployment configuration, documentation, and reverse-engineering evidence belong in that product repository.
- Do not add or retain an independent product implementation in this repository, including under `apps/`, `labs/`, `products/`, `experiments/`, `skills/`, or similarly named folders.
- Reverse engineering is a method, not an ownership exception. A donor study or clean-room implementation for an unrelated product must live in the destination product repository.
- Agent Work OS may keep product identity, destination-repository links, status, interface contracts, integration adapters, orchestration configuration, and pointers to external evidence. It must not vendor or duplicate the product's implementation.
- A feature belongs here only when its implementation directly serves Agent Work OS as a reusable, product-agnostic capability or as an adapter/orchestration boundary. Product-specific behavior stays with its product.
- When ownership is unclear, stop work on that branch and record its source, implementation, evidence, candidate destination, and the specific decision needed. Do not merge, migrate, or delete it until the owner decides.

## Change review

Before adding code, identify the canonical owning repository. For cross-repository work, keep each implementation in its owner repository and use an explicit versioned interface. Do not create a second source of truth in Agent Work OS.
