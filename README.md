# MetaBoost

Bulk metadata generator for microstock contributors. Upload your images, let an AI model write titles and keywords, and download a CSV that matches each stock site's upload format.

This repository is the web app. The background processing service lives in [metaboost-server](https://github.com/fabwaseem/metaboost-server).

## Features

- Google sign-in (NextAuth v5) with user, admin and super-admin roles
- Direct-to-S3 uploads through presigned URLs, so large batches never pass through the app server
- CSV export formats for Adobe Stock, Shutterstock, Freepik, Vecteezy and Dreamstime, including each site's category list
- Bring your own OpenAI or Gemini key, with an optional "use AI vision" mode and a preferred provider setting
- Controls for the number of keywords and the title length
- Background tasks with live progress, status (processing, completed, failed) and stored results
- Credit balance, transactions and PayPal checkout
- Built-in feedback board with upvotes, comments and roadmap status (under review, planned, in development, shipped)
- Admin area for users, tasks, transactions, feedback and settings, plus a maintenance-mode switch

## How it works

1. The browser asks `/api/presigned` for upload URLs and sends the images straight to S3.
2. `/api/generate` creates a `Task` row and posts the job to the processing server (`PROCESSING_SERVER_URL`).
3. The processing server calls the AI provider for each file, writes progress back to the database and builds the CSV rows.
4. The dashboard polls the task and offers the finished CSV for download.

## Tech stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Radix UI, Redux Toolkit, NextAuth v5, Prisma, PostgreSQL, AWS S3, PayPal.

## Quick start

```bash
git clone https://github.com/fabwaseem/metaboost.git
cd metaboost
npm install            # also runs prisma generate
cp .env.example .env   # fill in the values
npx prisma migrate deploy
npm run dev
```

The app runs on http://localhost:3000. Start [metaboost-server](https://github.com/fabwaseem/metaboost-server) as well and point `PROCESSING_SERVER_URL` at it.

## Environment variables

| Name | Purpose |
| --- | --- |
| `POSTGRES_PRISMA_URL` | Pooled PostgreSQL connection string used by Prisma |
| `POSTGRES_URL_NON_POOLING` | Direct connection string used for migrations |
| `AUTH_SECRET` | NextAuth secret |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google OAuth credentials |
| `NEXT_PUBLIC_BASE_URL` | Public URL of the app |
| `PROCESSING_SERVER_URL` | URL of the processing server |
| `AWS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `AWS_S3_BUCKET_NAME` | S3 bucket used for uploads |
| `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_API_BASE` | PayPal checkout |
| `EXCHANGE_RATE_API_KEY` | Exchange-rate API key used for currency conversion |
| `NEXT_PUBLIC_MAINTENANCE_MODE` | Set to `true` to show the maintenance page |

## Deploy

Deploy the app on Vercel or any Node host. It needs a PostgreSQL database, an S3 bucket, Google OAuth credentials and a running processing server. Run `npx prisma migrate deploy` against the production database before the first start.

## License

[MIT](LICENSE)

Built by [Waseem Anjum](https://fabwaseem.com).
