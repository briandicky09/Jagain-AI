# Contributing to Jagain-AI

Thank you for your interest in contributing to Jagain-AI!

## Local Setup

1. Clone the repository and install backend/frontend dependencies:

    ```bash
    composer install
    npm install
    ```

2. Copy `.env.example` to `.env`, generate an app key, and run migrations:

    ```bash
    cp .env.example .env
    php artisan key:generate
    php artisan migrate
    ```

3. Never commit real credentials or AI service secrets.

## Verification

```bash
php artisan test
./vendor/bin/phpstan analyse
```

## Pull Requests

- Create a focused branch off `main`.
- Keep changes minimal and add tests for bug fixes or new behavior.
