# Story to Comic 2.0

Backend foundation for transforming written stories into structured comic-generation workflows.

This second iteration focuses on a service-oriented Node.js backend with persistent storage, Redis support, and email delivery capabilities.

## Technology

- Node.js
- Express
- MongoDB with Mongoose
- Redis
- Nodemailer

## Current repository structure

```text
story-to-comic-2.0/
└── server/
    ├── src/
    ├── package.json
    └── package-lock.json
```

## Local development

### Prerequisites

- Node.js 20+
- npm
- MongoDB
- Redis
- SMTP credentials if email features are enabled

### Setup

```bash
git clone https://github.com/ad1820/story-to-comic-2.0.git
cd story-to-comic-2.0/server
npm install
npm run dev
```

Create a local `.env` file for database, Redis, and email configuration. Never commit real credentials.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server with Nodemon |
| `npm start` | Start the server |

## Project direction

Planned documentation and product work:

- Describe the story-to-scene and scene-to-panel pipeline
- Add request and response examples
- Document the data model and background-job lifecycle
- Add automated tests and continuous integration
- Add a client interface and generated-comic examples

## Status

Early-stage development. The backend structure is present, while the end-to-end comic generation experience and public API documentation are still being developed.
