# LedgerFlow
A personal finance dashboard built with Java 17, Spring Boot, Spring Data JPA, H2 and Angular. It supports creating, editing, deleting and filtering income and expense entries. The dashboard calculates totals from stored entries.

## Run locally
Requirements: Java 17, Maven, Node.js 20.11+ or 22, and npm.

1. From `backend`, run `mvn spring-boot:run`. The API listens on port 8080 and persists data in `backend/data`.
2. From `frontend`, run `npm install` then `npm start`.
3. Open http://localhost:4200.

## API
- GET /api/entries
- POST /api/entries
- PUT /api/entries/{id}
- DELETE /api/entries/{id}

Example request body
```json
{"description":"Monthly salary","amount":2500,"type":"INCOME","date":"2026-01-01","category":"Salary"}
```

## Verification
Run `mvn test` in backend and `npm run build` in frontend. Backend tests cover creation, listing and invalid amounts.

## Scope
This is a local demonstration using sample data. It has no user accounts or access control. Do not use real financial records.
