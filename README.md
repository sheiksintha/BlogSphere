# BlogSphere – Blog Management Application

## Project Overview

BlogSphere is a full-stack Blog Management Application developed as part of a web development assessment. It allows users to create, view, edit, and delete blog posts through a user-friendly interface.

The application uses Next.js for the frontend, Laravel REST APIs for the backend, and MySQL for database management.

## Features

- Create new blog posts.
- View all blog posts on the homepage.
- View individual blog post details.
- Edit existing blog posts.
- Delete blog posts.
- Upload blog images.
- Validate form inputs.
- Store blog information in a MySQL database.

Each blog post includes:
- Title
- Description
- Image
- Publish Date

## Technologies Used

**Frontend**
- Next.js
- React.js
- TypeScript
- CSS
- Axios

**Backend**
- PHP
- Laravel
- REST API

**Database**
- MySQL

**Development Tools**
- Visual Studio Code
- MySQL Workbench
- Postman
- Git and GitHub

## Project Structure

```text
BlogSphere/
│
├── frontend/
│   ├── app/
│   ├── lib/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── database/
│   ├── routes/
│   ├── storage/
│   ├── .env.example
│   └── composer.json
│
├── database/
│   └── blogsphere_db.sql
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd BlogSphere
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your actual GitHub repository URL.

### 2. Backend Setup (Laravel)

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Install PHP dependencies:

```bash
composer install
```

Create the environment file:

```bash
copy .env.example .env
```

Generate the Laravel application key:

```bash
php artisan key:generate
```

### 3. Database Configuration

Create a MySQL database named:

```sql
CREATE DATABASE blogsphere_db;
```

Configure the database details in `backend/.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=blogsphere_db
DB_USERNAME=root
DB_PASSWORD=
```

Add your own MySQL password if your local MySQL account requires one.

**Option A – Run Laravel migrations (recommended for a fresh database):**

```bash
php artisan migrate
```

**Option B – Import the provided SQL schema:**

Alternatively, import `database/blogsphere_db.sql` into MySQL Workbench to create the database tables. If you use this option, do not run the migrations again on the same database.

### 4. Configure Image Storage

Run the following command to create the public storage link:

```bash
php artisan storage:link
```

Start the Laravel development server:

```bash
php artisan serve
```

Backend API base URL:

```text
http://127.0.0.1:8000/api
```

### 5. Frontend Setup (Next.js)

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/blogs` | Retrieve all blog posts |
| POST | `/api/blogs` | Create a new blog post |
| GET | `/api/blogs/{id}` | Retrieve a single blog post |
| PUT | `/api/blogs/{id}` | Update an existing blog post |
| DELETE | `/api/blogs/{id}` | Delete a blog post |

## Database

The application uses MySQL to store blog post information.

The database schema is provided in:

```text
database/blogsphere_db.sql
```

Uploaded blog images are stored using Laravel's public storage.

## Testing

The REST API endpoints were tested using Postman.

The following operations were tested:
- Retrieve all blog posts.
- Create a blog post with an image.
- Retrieve an individual blog post.
- Update an existing blog post.
- Delete a blog post.

## Author

**Sheikh Sintha**

BlogSphere – Blog Management Application