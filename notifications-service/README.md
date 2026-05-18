# Notification Service

NestJS microservice for sending OTP and credentials emails.

## Environment

By default, this service loads the shared environment from ../server/.env so it can reuse the same Gmail credentials.
You can override this by setting NOTIFY_ENV_PATH or by creating a local .env file in this folder.

Required variables:
- EMAIL_HOST
- EMAIL_PORT
- EMAIL_USER
- EMAIL_PASS
- EMAIL_NO_REPLY

Optional:
- NOTIFICATION_PORT (default 8090)
- NOTIFY_ENV_PATH (absolute or relative path to an env file)

## Run

- npm install
- npm run start:dev

Endpoints:
- POST /notifications/otp
- POST /notifications/credentials
