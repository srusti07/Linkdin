# LinkedIn Sales Automation Tool

An AI-powered LinkedIn automation platform that helps sales teams and recruiters identify prospects, analyze profiles, and send hyper-personalized outreach messages — all from a single interface.

## Core Features

- **Profile Analyzer**: Reads LinkedIn bios, work history, posts, interests
- **Personalized Messaging**: GPT-powered connection + follow-up messages
- **Outreach Sequencing**: Simulates human-like delays in DMs
- **Smart Prospecting**: Filters leads based on ICP and contextual triggers
- **Response Dashboard**: Track connection rates, replies, and campaign ROI

## Tech Stack

- **Frontend**: React.js
- **Backend**: FastAPI (Python)
- **AI & NLP**: OpenAI GPT, spaCy for profile analysis
- **Scraping/API**: Puppeteer, LinkedIn API (if accessible)
- **Scheduling**: Celery for task queues
- **Database**: PostgreSQL

## Project Structure

```
├── frontend/               # React frontend application
├── backend/                # FastAPI backend application
├── docs/                   # Documentation
└── scripts/                # Utility scripts
```

## Getting Started

Follow the setup instructions in the frontend and backend directories to get started with development.