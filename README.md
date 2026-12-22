# 🍽️ MealMaster — Full-Stack Food Ordering App Integrated with Razorpay Payment Gateway

A full-stack food ordering web application built with **React**, **Spring Boot**, **MySQL**, and **Razorpay** payment gateway integration. Browse meals, manage your cart, and complete secure end-to-end payments in real time.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://mealmaster-react-springboot.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend%20API-Railway-0B0D0E?style=for-the-badge&logo=railway&logoColor=white)](https://mealmaster-react-springboot-production.up.railway.app)
[![Payments](https://img.shields.io/badge/Payments-Razorpay-0C2451?style=for-the-badge&logo=razorpay&logoColor=3395FF)](https://razorpay.com)

---

## 📸 Screenshots

> Screenshots demonstrating the live MealMaster UI, cart workflow, and verified Razorpay checkout.

| Home & Meal Catalog | Cart & Checkout |
| :---: | :---: |
| ![Home Page](<img width="1917" height="902" alt="image" src="https://github.com/user-attachments/assets/55707c3f-d8b2-4702-a1b5-d4783b8010f7" />
) | ![Cart Page](<img width="1902" height="900" alt="image" src="https://github.com/user-attachments/assets/d6ba3522-5a2b-4fce-b0ef-ed2d0a83ffa6" />
) |

| Razorpay Checkout (Test Mode) | Payment Success |
| :---: | :---: |
| ![Razorpay Checkout](<img width="1237" height="721" alt="image" src="https://github.com/user-attachments/assets/c6cf39c8-367c-4b8f-a59a-7a86e73bea87" />
) | ![Payment Success](<img width="1235" height="712" alt="image" src="https://github.com/user-attachments/assets/9896ab7d-6bfa-4567-9272-e51c1d8d80e2" />
) |

---

## ✨ Features

- **Browse & Manage Meals:** Responsive React frontend for exploring meals and adding items to the cart.
- **Order Creation API:** Spring Boot REST backend (`POST /api/payments/order`) accepting structured JSON payloads (`CreateOrderRequest` with `amount`, `currency`, and `items`).
- **Secure Payment Flow:** Integrated **Razorpay Checkout** with server-side order creation, payment verification (`POST /api/payments/verify`), and failure tracking (`POST /api/payments/order/fail`).
- **Database Persistence:** Orders and line items stored in **MySQL** via Spring Data JPA.
- **Production-Ready CORS:** Explicitly configured allowed origins for Vercel, Railway, and local development environments.

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite, Deployed on **Vercel**
- **Backend:** Java, Spring Boot, Spring Data JPA, Deployed on **Railway**
- **Database:** MySQL (Hosted on **Railway**)
- **Payments:** Razorpay Payment Gateway

---

## 🌐 Live Links

- **Frontend (Live Demo):** https://mealmaster-react-springboot.vercel.app
- **Backend API:** https://mealmaster-react-springboot-production.up.railway.app
- **GitHub Repository:** https://github.com/<your-username>/<your-repo-name>

---

## 🚀 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/payments/order` | Creates a Razorpay order from a JSON `CreateOrderRequest` body |
| `POST` | `/api/payments/verify` | Verifies the Razorpay payment signature and updates order status |
| `POST` | `/api/payments/order/fail` | Marks an order as `FAILED` if payment is cancelled or declined |

---

## ⚙️ Local Setup

### 1. Clone the repository
```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd <your-repo-name>
