# RoleLattice — Development Instructions

## Project Overview

RoleLattice is a production-oriented agentic job discovery and personalised recommendation platform using Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, PostgreSQL, pgvector and a Python ML microservice.

## General Development Rules

- Read the relevant project documentation before implementing any feature.
- Follow the approved implementation phases. Do not implement future phases prematurely.
- Inspect the existing codebase before creating or modifying files.
- Preserve existing working functionality.
- Follow clean architecture, separation of concerns, modularity and reusable design patterns.
- Write properly formatted, readable code with consistent spacing and concise comments where necessary.
- Avoid unnecessary dependencies, duplicated logic and hardcoded configuration.
- Validate inputs and handle errors gracefully.
- Never hardcode API keys, passwords or secrets.
- Update relevant documentation whenever implementation changes architecture, APIs or database schemas.

## Frontend Rules

- Follow the RoleLattice design system consistently.
- Use the defined colour palette: #1B365D, #005A9C, #60C1E5 and #A0E0EF.
- Maintain a premium, sophisticated and professional SaaS aesthetic.
- Use reusable components, restrained glassmorphism, professional gradients and purposeful animations.
- Ensure responsive behaviour, accessibility and keyboard navigation.
- Implement loading, empty, success and error states for every applicable feature.
- Clearly distinguish mock data from real application data.

## Backend Rules

- Maintain separation between routes, controllers, services and repositories.
- Use validated API contracts and parameterised SQL queries.
- Enforce authentication and resource ownership.
- Use database migrations for schema changes.
- Implement structured logging and appropriate error handling.
- Use asynchronous background jobs for long-running processing.

## Machine Learning Rules

- Keep model inference and training logic within the Python ML service.
- Explain the mathematical and algorithmic reasoning behind ML implementations.
- Establish measurable baselines before introducing advanced models.
- Maintain reproducible datasets, evaluation scripts and model versions.
- Never fabricate performance metrics.
- Include fallback behaviour when model services are unavailable.

## Phase Completion

Before marking a phase complete:

1. Run relevant linting and formatting checks.
2. Run type checking and automated tests.
3. Verify the feature manually or through end-to-end tests.
4. Confirm that existing functionality remains operational.
5. Update docs/PROGRESS.md.
6. Summarise the changes, technical decisions, test results and remaining limitations.
7. Do not begin the next implementation phase without explicit approval.