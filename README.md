# Todo Application

A full-stack todo application built with React and Django REST Framework, containerized with Docker.

## Tech Stack

### Backend
- Python 3.11
- Django 4.2
- Django REST Framework
- PostgreSQL 15
- Docker

### Frontend
- React 18
- Axios for API calls
- Docker

## Project Structure

```
├── backend/
│   ├── backend/          # Django project settings
│   ├── todo/            # Todo app with models and API
│   ├── Dockerfile       # Backend container configuration
│   └── requirements.txt # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── templates/   # React components
│   │   └── App.js       # Main React component
│   ├── Dockerfile       # Frontend container configuration
│   └── package.json     # Node.js dependencies
└── docker-compose.yml   # Multi-container Docker setup
```

## Prerequisites

- Docker and Docker Compose
- Git (optional, for version control)

## Quick Start

1. Clone the repository (if using Git):
   ```bash
   git clone <repository-url>
   cd todo-project
   ```

2. Start the application:
   ```bash
   docker-compose up -d --build
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api/todos/

## API Endpoints

- `GET /api/todos/` - List all todos
- `POST /api/todos/add/` - Create a new todo
- `PUT /api/todos/{id}/update/` - Update a todo
- `DELETE /api/todos/{id}/delete/` - Delete a todo

### Request/Response Examples

#### Create Todo
```bash
POST /api/todos/add/
{
    "title": "Task name",
    "completed": false
}
```

#### Update Todo
```bash
PUT /api/todos/1/update/
{
    "title": "Updated task",
    "completed": true
}
```

## Development Setup

### Backend Development

1. Install Python dependencies:
   ```bash
   cd backend
   python -m venv .venv
   source .venv/bin/activate  # Linux/macOS
   # or
   .venv\Scripts\activate     # Windows
   pip install -r requirements.txt
   ```

2. Database setup:
   ```bash
   python manage.py migrate
   ```

3. Run development server:
   ```bash
   python manage.py runserver
   ```

### Frontend Development

1. Install Node.js dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Start development server:
   ```bash
   npm start
   ```

## Docker Commands

- Build and start containers:
  ```bash
  docker-compose up -d --build
  ```

- View logs:
  ```bash
  docker-compose logs -f
  ```

- Stop containers:
  ```bash
  docker-compose down
  ```

- Remove containers and volumes:
  ```bash
  docker-compose down -v
  ```

## Environment Variables

### Backend (.env)
```
DEBUG=1
ALLOWED_HOSTS=localhost,127.0.0.1
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
```

## Database

The application uses PostgreSQL with the following default configuration:
- Database: todos
- User: postgres
- Password: postgres
- Host: db (in Docker network)
- Port: 5432

## Troubleshooting

1. If the backend returns 500 errors after startup:
   ```bash
   docker-compose exec backend python manage.py migrate
   ```

2. If frontend can't connect to backend:
   - Verify REACT_APP_API_URL in frontend environment
   - Check if backend container is running
   - Ensure database migrations are applied

3. For database connection issues:
   - Ensure PostgreSQL container is running
   - Check database credentials match in settings.py
   - Wait a few seconds after container startup for database initialization

## Production Considerations

For production deployment:

1. Update Django settings:
   - Set DEBUG=False
   - Configure proper ALLOWED_HOSTS
   - Use strong SECRET_KEY
   - Enable HTTPS

2. Frontend optimizations:
   - Build static files: `npm run build`
   - Serve through Nginx

3. Database:
   - Use managed database service
   - Configure proper user permissions
   - Regular backups

4. Security:
   - Configure CORS properly
   - Use environment variables for sensitive data
   - Implement authentication if needed