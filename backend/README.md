# DEEPCHECK AI - Backend

The backend engine for DEEPCHECK AI, providing the core forensic analysis services, user management, and API infrastructure.

## Core Services
- **Forensic Engine**: Integrates advanced AI models (Wav2Vec 2.0, HuBERT) for deepfake detection.
- **Auth Service**: Secure user authentication and management via Firebase and JWT.
- **Analysis Service**: Handles media processing, metadata extraction, and report generation.
- **Mail Service**: Automated OTP delivery and notification system.

## Tech Stack
- NestJS (Framework)
- Prisma (ORM)
- PostgreSQL / SQLite (Database)
- JWT (Security)
- Firebase Admin SDK

## Project Setup
```bash
$ npm install
$ npx prisma generate
$ npx prisma migrate dev
$ npm run start:dev
```
