# Balance Sport Complex

An independent, multilingual website concept exploring how a fitness complex can present its services, facilities, pricing, schedules, and trainers through a modern digital experience.

> **Disclaimer:** This is an independent portfolio concept. It is not the official website of Balance Sport Complex and does not imply an affiliation, endorsement, or commission from the business.

## Project Overview

The project explores a centralized website experience through which prospective gym members can discover available services, review membership information, explore training opportunities, and interact with demonstration contact and trial forms.

The website supports three languages: Armenian, Russian, and English.

## Features

- Fitness services presentation
- Membership and pricing information
- Training schedule
- Trainer profiles
- Frequently asked questions
- Social proof section
- Trial registration and contact form demonstrations
- Armenian, Russian, and English language switching

The forms are frontend demonstrations and do not submit information to a production backend.

## Technology Stack

| Technology | Version |
|---|---|
| React | 19 |
| TypeScript | 7 |
| Vite | 8 |
| Tailwind CSS | 4 |
| Lucide React | As declared in package.json |

The project manifest also includes Express, dotenv, and @google/genai. Their presence in the dependency manifest does not establish that production backend services or AI functionality are operational.

## Getting Started

### Prerequisites

The following versions were used during local testing:

- Node.js 24.19.0
- npm 11.17.0

### Installation

From the project root, install the dependencies:

```bash
npm install --ignore-scripts --legacy-peer-deps
```

An ordinary `npm install` encountered a Vite/esbuild peer-dependency conflict during testing.

The command above was successfully used as a temporary installation workaround. It is not a confirmed permanent resolution of the dependency conflict.

### Development

Start the local development server:

```bash
npm run dev -- --host 127.0.0.1
```

Open the local address displayed in the terminal.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript checks without emitting files |

The project also contains a clean script that uses `rm`. This script is not portable across standard Windows shell environments.

## Project Structure

```text
balance-sport-complex/
├── public/
├── src/
│   └── assets/
│       └── images/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Testing and Validation

The following checks were completed during local development:

| Check | Result |
|---|---|
| TypeScript checks | Passed |
| Production build | Passed |
| Desktop homepage | Rendered in a limited smoke test |
| Language switching | HY to EN checked |
| Navigation | Services and Join checked |
| Empty trial form validation | Checked |
| Production form submission | Not implemented |
| Comprehensive testing | Not performed |
| Mobile testing | Not performed |

Vite produced a configuration warning involving `__dirname`. This warning remains unresolved.

The results above reflect limited local checks and should not be interpreted as comprehensive production-readiness certification.

## Deployment Status

Google AI Studio marked the application as published. However, a publicly accessible deployment URL has not been independently verified.

A live demonstration link will be added once the deployment has been confirmed.

## Security and Repository Hygiene

The `.gitignore` excludes environment files, installed dependencies, generated output, and Google AI Studio metadata.

A preliminary text search for common credential patterns and email addresses did not identify actual credentials. Only placeholders and identifiers were identified.

This was not a comprehensive security audit, and binary assets were not scanned.

## Branding, Assets, and Licensing

The owner reports permission for demo use of the images. Rights to use business-related branding and logos remain to be clarified.

The accuracy of business-related claims, social proof, pricing, and other presented information has not been independently verified.

The site links to the Google-hosted Manrope font. Google Fonts lists Manrope under the SIL Open Font License 1.1. This font license does not establish a license for the project as a whole.

No project-wide license is asserted in this README.

The repository is intended to remain private until publication is separately approved and outstanding asset and branding rights have been resolved.

## Author

**Narek Simonyan**

Web Design & Development

GitHub: https://github.com/nareksimonyan005

Initial private repository status: Images are included based on the owner's stated permission for demo use. The logo component is withheld pending rights clarification; a fresh clone may not build or reproduce the design until it is added.