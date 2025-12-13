# E-commerce Backend System

A complete backend API for an e-commerce platform built with Node.js, Express, and MongoDB.

## Features
- **Authentication**: JWT-based auth with HTTP-only cookies.
- **User Management**: Profile updates, address management, and role-based access (Admin/User).
- **Product Management**: CRUD operations, image uploads (Cloudinary), search, and filtering.
- **Shopping Cart**: Add to cart, update quantities, and clear cart.
- **Order System**: Create orders, payment status, and order history.
- **Reviews**: Users can rate and review products.
- **Security**: Data sanitization, XSS protection, and rate limiting.

## Tech Stack
- Node.js & Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens) & Argon2
- Cloudinary (Image Storage)
- Nodemailer (Email Services)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-link>
   cd ecommerce-backend

   API Endpoints Summary
## Auth
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user
- POST /api/auth/logout - Logout user

## Products
- GET /api/products - Get all products (with pagination/search)
- GET /api/products/:id - Get single product
- POST /api/products - Create product (Admin)

## Orders
- POST /api/orders - Create a new order
- GET /api/orders - Get my orders