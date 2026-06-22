# 📚 BookVault — Bookstore Management System

A full-stack web application for managing a bookstore, built with the **MERN Stack** (MongoDB, Express.js, React, Node.js).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.x-61DAFB.svg)

## ✨ Features

### Customer Features
- 📖 Browse books with search, filter by genre, and sort
- 🛒 Shopping cart with quantity management
- 📦 Place orders with shipping address
- 📋 View order history and status
- 🔐 Secure authentication (JWT)

### Admin Features
- 📊 Dashboard with analytics (total books, orders, revenue)
- 📚 Full book management (CRUD operations)
- 📦 Order management with status updates
- 👥 Role-based access control

### Technical Features
- 🎨 Premium dark-themed UI with glassmorphism design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔒 JWT authentication with bcrypt password hashing
- 📄 Swagger API documentation
- ⚡ Optimized queries with pagination and indexing

---

## 🛠️ Tech Stack

| Layer      | Technology                           |
|------------|--------------------------------------|
| Frontend   | React 18, Vite, React Router v6     |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB, Mongoose                   |
| Auth       | JWT, bcryptjs                       |
| State      | React Context API                   |
| HTTP       | Axios                               |
| Docs       | Swagger / OpenAPI 3.0               |
| Styling    | Vanilla CSS (dark glassmorphism)    |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **MongoDB** (local installation or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/A-P-S-Bhaidav/Bookstore-Management-System.git
cd Bookstore-Management-System
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret

# Seed the database with sample data
npm run seed

# Start the server
npm run dev
```

The API will be running at `http://localhost:5000`
Swagger docs available at `http://localhost:5000/api-docs`

### 3. Frontend Setup

```bash
cd frontend
npm install

# Start the dev server
npm run dev
```

The app will be running at `http://localhost:5173`

---

## 📁 Project Structure

```
Bookstore_Management/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/       # Auth, error handling, validation
│   ├── models/          # Mongoose schemas (User, Book, Order)
│   ├── routes/          # Express routes
│   ├── seeds/           # Database seed scripts
│   ├── swagger/         # API documentation config
│   └── server.js        # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # React Context (Auth, Cart)
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service layer
│   │   ├── App.jsx      # Root component with routing
│   │   └── index.css    # Design system
│   └── index.html
├── .gitignore
└── README.md
```

---

## 🔑 API Endpoints

### Authentication
| Method | Endpoint        | Access  | Description        |
|--------|----------------|---------|--------------------|
| POST   | /api/register  | Public  | Register new user  |
| POST   | /api/login     | Public  | Login user         |
| GET    | /api/me        | Private | Get user profile   |

### Books
| Method | Endpoint              | Access  | Description              |
|--------|-----------------------|---------|--------------------------|
| GET    | /api/books            | Public  | List books (paginated)   |
| GET    | /api/books/featured   | Public  | Get featured books       |
| GET    | /api/books/:id        | Public  | Get book details         |
| POST   | /api/books            | Admin   | Create a book            |
| PUT    | /api/books/:id        | Admin   | Update a book            |
| DELETE | /api/books/:id        | Admin   | Delete a book            |

### Orders
| Method | Endpoint                  | Access  | Description           |
|--------|---------------------------|---------|-----------------------|
| POST   | /api/orders               | Private | Create an order       |
| GET    | /api/orders/my            | Private | Get user's orders     |
| GET    | /api/orders/:id           | Private | Get order details     |
| GET    | /api/orders               | Admin   | Get all orders        |
| PUT    | /api/orders/:id/status    | Admin   | Update order status   |

---

## 🧪 Test Accounts

After running `npm run seed`, use these accounts:

| Role     | Email                | Password     |
|----------|---------------------|--------------|
| Admin    | admin@bookstore.com | admin123     |
| Customer | john@example.com    | customer123  |

---

## 🌐 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository on [Vercel](https://vercel.com)
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add env variable: `VITE_API_URL=https://your-backend-url.com/api`

### Backend (Render)
1. Create a new Web Service on [Render](https://render.com)
2. Connect to your GitHub repo, set root directory to `backend`
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`

---

## 📝 License

This project is licensed under the MIT License.

---

## 👤 Author

**A-P-S-Bhaidav**

- GitHub: [@A-P-S-Bhaidav](https://github.com/A-P-S-Bhaidav)
