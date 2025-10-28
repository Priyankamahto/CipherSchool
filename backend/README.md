# CipherStudio Backend

Backend API for CipherStudio - A browser-based React IDE.

## Features

- RESTful API for project management
- MongoDB for data persistence
- Create, read, update, and delete projects
- Save and load project files

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```bash
cp .env.example .env
```

3. Update the `.env` file with your MongoDB connection string

4. Run the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Health Check
- `GET /api/health` - Check API status

### Projects
- `POST /api/projects` - Create a new project
- `GET /api/projects` - Get all projects
- `GET /api/projects/:projectId` - Get a specific project
- `PUT /api/projects/:projectId` - Update a project
- `DELETE /api/projects/:projectId` - Delete a project

### User Projects
- `GET /api/users/:userId/projects` - Get all projects for a user

## MongoDB Schema

```javascript
Project {
  projectId: String (unique),
  userId: String (default: 'anonymous'),
  title: String,
  files: [
    {
      name: String,
      content: String,
      language: String,
      id: String
    }
  ],
  createdAt: Date,
  updatedAt: Date
}
```

## Deployment

The backend can be deployed to:
- Render
- Railway
- Cyclic
- Heroku

Make sure to set the `MONGODB_URI` environment variable in your hosting platform.

