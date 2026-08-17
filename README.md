# Darja Fashion E-Commerce

Darja is a full-stack e-commerce web application featuring modern Indian and trendy fashion collections with Node.js, Express, MongoDB, and interactive web pages.

## Features

- **Collections & Categories**:
  - Abstract Designs
  - Bollywood Themes
  - Floral Collections
  - Marathi Culture Themes
  - Kids & Couple Editions
  - Travel & Tea Collections
- **Authentication**: User registration and login secured with JWT and bcrypt password hashing.
- **Cart & Checkout**: Add to cart, view cart items, and place orders.
- **RESTful APIs**:
  - `/api/users`: Registration, login, profile management
  - `/api/products`: Product listings and category filtering
  - `/api/cart`: Cart operations
  - `/api/orders`: Order placement and order history

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Snehal2008/Darja.git
   cd Darja
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Update `MONGO_URI` and `JWT_SECRET` as needed.

4. Start the server:
   ```bash
   # Production
   npm start

   # Development
   npm run dev
   ```

5. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```
