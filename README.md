# AI CRM Assistant

An AI-powered CRM assistant that manages contacts, tracks deals through a visual pipeline, and uses Google Gemini to score leads, draft follow-ups, and surface relationship insights.

## Features

- **Contact Management** -- Searchable, sortable table of 50+ contacts with lead scores, tags, and company details
- **Deal Pipeline** -- Drag-and-drop Kanban board with 6 stages (Lead through Closed Won/Lost)
- **AI Lead Scoring** -- Gemini analyzes contact data and activity history to score leads 1-100 with reasoning
- **Smart Follow-ups** -- AI drafts personalized follow-up emails based on relationship history
- **Relationship Summaries** -- AI-generated summaries with key points and next steps
- **Pipeline Insights** -- AI surfaces risk alerts, opportunities, and action items across all deals
- **Activity Timeline** -- Chronological log of calls, emails, meetings, and notes per contact
- **Activity Logger** -- Log new activities linked to contacts and deals
- **CSV Import** -- Bulk import contacts with column mapping and preview
- **CSV Export** -- Export contacts and deals to CSV
- **Dark Mode** -- System-aware theme toggle (light/dark/system)
- **Dashboard** -- Stats cards, pipeline chart, and AI insights overview

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4.1 + shadcn/ui
- **AI:** Google Gemini 2.5 Flash via @google/genai SDK
- **Charts:** Recharts
- **Drag & Drop:** @hello-pangea/dnd
- **Validation:** Zod (v4 with native JSON Schema)
- **CSV Parsing:** PapaParse

## Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd ai-crm-assistant

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
ai-crm-assistant/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout with nav, theme, CRM provider
│   ├── dashboard/page.tsx    # Dashboard with stats and insights
│   ├── contacts/
│   │   ├── page.tsx          # Contact list with search/filter
│   │   └── [id]/page.tsx     # Contact detail + AI suggestions
│   ├── pipeline/
│   │   ├── page.tsx          # Kanban deal board
│   │   └── [id]/page.tsx     # Deal detail
│   ├── import/page.tsx       # CSV contact import
│   └── api/
│       ├── lead-score/       # AI lead scoring
│       ├── follow-up/        # AI follow-up email drafting
│       ├── insights/         # AI pipeline insights
│       └── summarize/        # AI relationship summary
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── dashboard/            # Dashboard-specific components
│   ├── kanban-board.tsx      # Drag-and-drop pipeline
│   ├── deal-card.tsx         # Deal card for Kanban
│   ├── contact-table.tsx     # Sortable contact table
│   ├── contact-detail.tsx    # Contact profile with AI panel
│   ├── activity-timeline.tsx # Chronological activity list
│   ├── activity-logger.tsx   # Log new activities
│   ├── csv-importer.tsx      # CSV upload with column mapping
│   └── theme-toggle.tsx      # Dark mode toggle
├── lib/
│   ├── gemini.ts             # Gemini client singleton
│   ├── types.ts              # TypeScript interfaces
│   ├── schemas.ts            # Zod schemas for AI output
│   ├── crm-store.tsx         # React Context store
│   └── export.ts             # CSV export utilities
└── data/seed/                # Static seed data (JSON)
```

## AI Endpoints

| Endpoint | Purpose | Input | Output |
|----------|---------|-------|--------|
| POST /api/lead-score | Score a lead | Contact + activities | Score (1-100), reasoning, factors |
| POST /api/follow-up | Draft follow-up email | Contact + last 5 activities | Subject, body, tone |
| POST /api/insights | Pipeline insights | All deals + activities | Risk alerts, opportunities, actions |
| POST /api/summarize | Relationship summary | Contact + all activities | Summary, key points, next steps |

## Demo Mode

This is a portfolio demo app. All data lives in-memory via React Context and resets on page refresh. Seed data provides 50 contacts, 20 deals, and 60 activities for an impressive first load.

## License

MIT
