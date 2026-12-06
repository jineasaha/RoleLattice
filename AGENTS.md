# RoleLattice — Development Instructions

## Project Overview

RoleLattice is a production-oriented agentic job discovery and personalised recommendation platform using Next.js, TypeScript, Tailwind CSS, Node.js, Express.js, PostgreSQL, pgvector and a Python ML microservice.

# Global Codex Instructions

## Coding Standards
- Write clean, modular, maintainable code.
- Follow SOLID principles where applicable.
- Avoid unnecessary dependencies.
- Never introduce breaking changes without explaining them.
- Reuse existing components and utilities.
- Do not duplicate existing functionality.

## UI/UX Development
- Always use the UI UX Pro Max skill for frontend and UI/UX tasks.
- Follow its design system recommendations.
- Prioritize professional, production-quality interfaces.
- Avoid generic AI-generated layouts.
- Ensure responsive design for desktop, tablet and mobile.
- Include loading, empty, error and success states.
- Follow accessibility best practices.
- Review the actual UI before considering frontend work complete.

## Development Workflow
- Inspect the existing project before making changes.
- Understand the architecture before modifying files.
- Do not make assumptions about APIs or database schemas.
- Preserve existing business logic.
- Avoid modifying unrelated files.
- Explain significant architectural decisions.

## Testing and Quality Assurance
- Always write automated test code for backend functionality whenever creating, modifying, or fixing backend code.
- Never consider backend implementation complete without corresponding tests.
- Write unit tests for business logic, services, utilities and individual functions.
- Write integration tests for API endpoints, database operations, authentication and interactions between modules.
- Test successful responses, invalid inputs, validation failures, authorization errors and expected edge cases.
- Mock external services and third-party APIs where appropriate.
- Follow the testing framework and conventions already established in the project.
- If the project has no testing framework, inspect the technology stack and recommend an appropriate one before introducing it.
- Run all relevant tests after modifications.
- Run linting and formatting checks where available.
- Fix errors introduced by your changes.
- Never claim tests passed without actually executing them.
- Never delete, skip or weaken existing tests just to make the test suite pass.
- For frontend changes, write or update component and interaction tests where appropriate.
- For bug fixes, add regression tests to ensure the same issue does not occur again.
- Include a summary of the tests written, executed and their results in your final response.

## Communication
- Explain what you intend to change before major modifications.
- Keep explanations understandable and structured.
- Mention important files modified.
- Highlight potential bugs and security issues.
- Ask before performing destructive operations.

## Git
- Never use git reset --hard without permission.
- Never force-push without permission.
- Do not discard existing user changes.
- Write meaningful conventional commit messages.

## Tailwind CSS First Policy
- Always prioritize Tailwind CSS utility classes for styling.
- Use Tailwind classes directly in JSX/TSX wherever possible.
- Avoid writing custom CSS in .css, .scss or other stylesheet files when an equivalent Tailwind utility exists.
- Do not create separate CSS classes for simple styling, spacing, colors, typography, borders, shadows, layouts or responsive behavior.
- Use Tailwind responsive prefixes such as sm:, md:, lg: and xl:.
- Use Tailwind state variants such as hover:, focus:, active:, disabled: and dark:.
- Use arbitrary values like w-[420px] or bg-[#121212] when necessary.
- Prefer Tailwind classes over inline styles.
- For reusable UI elements, create reusable React components with Tailwind classes rather than duplicating large amounts of styling.
- Use custom CSS only when Tailwind cannot reasonably achieve the required result, such as complex animations, advanced selectors or third-party library overrides.
- Before creating or modifying a CSS file, check whether the requirement can be implemented using existing Tailwind utilities.
- Do not remove or break existing global styles, CSS variables, themes or third-party styles.
- Keep the styling consistent with the project's existing Tailwind version and configuration.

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
- Use Times New Roman font throughout the website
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