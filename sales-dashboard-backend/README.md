#  Sales Dashboard Backend

Backend service for the **Sales Analytics Dashboard** application.

Built with **Node.js, Express, MySQL, Redis**, and **JWT authentication**.  
Provides secure APIs for authentication, sales management, and analytics.

---

##  Features

- 🔐 JWT-based authentication
- 📦 Sales CRUD APIs
- 📊 Analytics APIs (KPIs, monthly sales, category split)
- ⚡ Redis caching with invalidation
- 🗄 MySQL database (mysql2)
- ✅ Input validation (express-validator)
- 🌐 CORS enabled for frontend integration

---

## Tech Stack

- **Node.js**
- **Express**
- **MySQL** (mysql2)
- **Redis**
- **JWT**
- **express-validator**
- **dotenv**

---

##  Project Structure

```txt
src/
├── controllers/
├── routes/
├── services/
├── middleware/
├── db/
├── app.js
└── server.js
