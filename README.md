# dew-luck-be

A simple backend API for the dew-luck web application.

## ⚠️ Local Use Only

This is a **simple backend for local development only**. It is **NOT production-ready** and should never be deployed to a production environment.

Why not production?
- Uses synchronous file operations that block the server
- No authentication or authorization
- File-based storage (data.json) with no concurrent access protection
- No input sanitization or comprehensive validation
- Hardcoded configuration values
- No logging or monitoring

## What is dew-luck?

dew-luck is a person selection tool for managing groups and selecting people based on weighted random selection. It helps teams fairly distribute tasks or responsibilities by tracking who has been selected previously.

## Features

- Create and manage groups of people
- Each person has a weight (for future weighted selection)
- Track selection history (isSelected flag)
- Reset selections for a group
- CORS enabled for frontend at `http://localhost:5173`

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Run the development server:**
```bash
npm run dev
```

The server will start at `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/groups` | Get all groups |
| POST | `/groups` | Create a new group |
| PUT | `/groups/:groupId` | Update a group |
| DELETE | `/groups/:groupId` | Delete a group |
| PUT | `/groups/:groupId/persons/:personName/selected` | Mark a person as selected |
| PUT | `/groups/:groupId/reset-selections` | Reset all selections in a group |


## Data Storage

Data is stored in `src/data.json`. This file is created automatically if it doesn't exist.

## Tech Stack

- Node.js
- Express 5
- TypeScript
- tsx (for development hot reload)

## License

AGPL-3.0
