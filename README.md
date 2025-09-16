
# URL Shortener with Authentication

## Overview
URL Shortener with Authentication is a robust web application that enables users to securely shorten long URLs, manage their personal links, and ensure privacy through user authentication. Built with Node.js, Express, PostgreSQL, and Drizzle ORM, this project emphasizes security, scalability, and ease of use.

## Features
- **User Authentication:** Secure registration and login using JWT.
- **URL Shortening:** Generate short codes for long URLs, with optional custom codes.
- **User-Specific Management:** View, create, and delete URLs associated with your account.
- **Redirection:** Instantly redirect short URLs to their original destinations.
- **Validation:** Input validation powered by Zod for reliability.
- **Password Security:** Passwords are hashed and salted for maximum protection.

## Technology Stack
- Node.js & Express.js
- PostgreSQL
- Drizzle ORM
- Zod (validation)
- JWT (authentication)

## Project Structure
- `controllers/` — Business logic for user and URL operations
- `db/` — Database configuration and connection
- `middlewares/` — Authentication and request middleware
- `models/` — Database schema definitions
- `routes/` — API route definitions
- `services/` — Service layer for reusable logic
- `utils/` — Utility functions
- `validation/` — Request validation schemas
- `views/` — (Optional) Frontend templates

## Getting Started
1. **Clone the repository:**
	```sh
	git clone https://github.com/your-username/url-shortener-auth.git
	cd url-shortener-auth
	```
2. **Install dependencies:**
	```sh
	pnpm install
	```
3. **Configure environment variables:**
	- Create a `.env` file and add your database connection string and JWT secret.
4. **Run database migrations:**
	```sh
	pnpm db:push
	```
5. **Start the development server:**
	```sh
	npm run dev
	```

## API Endpoints
| Method | Endpoint           | Description                          |
|--------|--------------------|--------------------------------------|
| POST   | `/user/signup`     | Register a new user                  |
| POST   | `/user/login`      | Authenticate and receive a token     |
| POST   | `/shorten`         | Create a new short URL (auth needed) |
| GET    | `/:shortCode`      | Redirect to the original URL         |
| GET    | `/urls`            | List all URLs for the user           |
| DELETE | `/urls/:id`        | Delete a URL (auth needed)           |

## License
This project is licensed under the MIT License.
