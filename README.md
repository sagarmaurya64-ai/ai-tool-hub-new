# AI Tool Hub

A web scraper and API service for discovering and managing AI tools from theresanaiforthat.com.

## Features

- 🤖 Automated web scraping of AI tools
- 🔥 Firebase Firestore integration
- 🚀 RESTful API with Express.js
- ⚡ Fast build and deployment

## Quick Start

### Installation

```bash
npm install
```

### Running the Application

**Start the API server:**
```bash
npm start
```

**Run the scraper:**
```bash
npm run scrape
```

**Development mode with auto-reload:**
```bash
npm run dev
```

## API Endpoints

### GET /api/tools
Returns all AI tools from the database.

**Response:**
```json
[
  {
    "name": "Tool Name",
    "category": "Category",
    "url": "https://example.com",
    "logo": "https://example.com/logo.png",
    "description": "Tool description",
    "release": "2024-01",
    "scrapedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

## Configuration

1. Add your Firebase service account key as `serviceAccountKey.json` in the root directory
2. The server runs on port 3000 by default (configurable via PORT environment variable)

## Project Structure

```
.
├── index.js              # Express API server
├── scraper.js            # Web scraper
├── aitoolhub.html        # Frontend HTML
├── package.json          # Dependencies and scripts
└── serviceAccountKey.json # Firebase credentials (not in git)
```

## Scripts

- `npm start` - Start the production server
- `npm run scrape` - Run the web scraper
- `npm run dev` - Start development server with nodemon
- `npm run build` - Build the project

## License

ISC
