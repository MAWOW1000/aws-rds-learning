# AWS RDS Learning - Node.js

A Node.js + Express project for learning AWS RDS (MySQL) integration with a modern CRUD UI.

**Live Demo**: [https://aws-rds-learning.onrender.com](https://aws-rds-learning.onrender.com)

## Project Structure

```
aws-rds-learning/
├── public/
│   └── index.html               # Modern CRUD UI (TailwindCSS + Lucide)
├── src/
│   ├── app.js                    # Express server entry point
│   ├── config/
│   │   └── database.js           # MySQL connection pool
│   ├── controllers/
│   │   └── userController.js     # CRUD controller for users
│   ├── routes/
│   │   └── users.js              # User API routes
│   └── scripts/
│       └── initDb.js             # Database & table initialization
├── .env.example                  # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

## Prerequisites

- **Node.js** 18+
- **AWS Account** with an RDS MySQL instance running
- Your RDS instance's **endpoint**, **port**, **username**, and **password**

## Setup

### 1. Create an RDS MySQL Instance (if you haven't)

In the AWS Console:
1. Go to **RDS → Create database**
2. Choose **MySQL** (Free Tier eligible)
3. Set master username/password
4. Under **Connectivity**, ensure **Public access = Yes** (for learning)
5. Create the instance and wait for it to become **Available**
6. Copy the **Endpoint** address

> ⚠️ Make sure your **Security Group** allows inbound traffic on port **3306** from your IP.

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your RDS credentials:

```env
DB_HOST=your-rds-endpoint.amazonaws.com
DB_PORT=3306
DB_USER=admin
DB_PASSWORD=your-password
DB_NAME=rds_learning
PORT=3000
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Initialize Database (create tables)

```bash
npm run init-db
```

This creates the `rds_learning` database and two tables:
- **users** — id, name, email, created_at, updated_at
- **posts** — id, user_id, title, content, created_at, updated_at (FK → users)

### 5. Start the Server

```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

## API Endpoints

| Method | Endpoint         | Description      |
|--------|-----------------|------------------|
| GET    | /api/users       | List all users   |
| GET    | /api/users/:id   | Get user by ID   |
| POST   | /api/users       | Create a user    |
| PUT    | /api/users/:id   | Update a user    |
| DELETE | /api/users/:id   | Delete a user    |

### Example Requests

```bash
# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'

# List all users
curl http://localhost:3000/api/users

# Get user by ID
curl http://localhost:3000/api/users/1

# Update a user
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Updated"}'

# Delete a user
curl -X DELETE http://localhost:3000/api/users/1
```

## Deployment

### Render (Live)

The app is deployed on [Render](https://render.com) at [https://aws-rds-learning.onrender.com](https://aws-rds-learning.onrender.com).

Environment variables are configured in the Render dashboard:
- `DB_HOST` — RDS endpoint
- `DB_PORT` — 3306
- `DB_USER` — admin
- `DB_PASSWORD` — (set in Render)
- `DB_NAME` — rds_learning

### GitHub

Repository: [https://github.com/MAWOW1000/aws-rds-learning](https://github.com/MAWOW1000/aws-rds-learning)

## Key Concepts to Explore

- **Connection Pooling** — `mysql2/promise` uses a pool to reuse connections efficiently
- **Prepared Statements** — Parameterized queries (`?` placeholders) prevent SQL injection
- **RDS Security Groups** — Control which IPs can access your database
- **RDS Monitoring** — Check CloudWatch metrics in the AWS Console
- **RDS Backups** — Automated backups are enabled by default
