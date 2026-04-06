# Supergrade Backend

Spring Boot + MongoDB backend for the Supergrade React frontend.

## Prerequisites
- Java 17+
- Maven
- MongoDB running locally or a MongoDB URI

## Configure
Set the MongoDB connection with an environment variable:

```bash
MONGODB_URI=mongodb://localhost:27017/supergrade
```

Optional: allow a different frontend origin for CORS:

```bash
FRONTEND_URL=http://localhost:3000
```

## Run
From `supergrade-backend`:

```bash
mvn spring-boot:run
```

The API will start on `http://localhost:8080`.

## API
- `POST /api/leads` - Create a lead
- `GET /api/leads` - List all leads (for testing)
- `GET /api/leads/health` - Simple health check
- `POST /api/auth/register` - Register a user
- `POST /api/auth/login` - Login with email/password
