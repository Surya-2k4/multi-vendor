# 🌍 Tribal eCommerce Platform – Full System Build Instructions

## 🧠 Role

Act as a **senior full-stack software architect and developer**.  
Design and build a **production-ready, mobile-first web application** with a **professional, accessible, and user-friendly UI/UX**.

---

## 📌 Project Overview

Build a **social-impact eCommerce platform** that connects **tribal communities (producers)** directly with **customers (buyers)**.

### Core Purpose:

- Highlight **real-life struggles and stories of tribal communities**
- Showcase how products are **cultivated, handcrafted, and prepared**
- Enable **fair trade** by removing middlemen
- Help tribal communities **earn better value for their products**

> ⚠️ Storytelling is as important as commerce. Do NOT treat this as a basic eCommerce app.

---

## 👥 User Roles & Permissions

### 1. Customer (End User)

- Browse products
- Filter by category and tribal location
- View product details:
  - Images
  - Price
  - Description
  - Story behind the product
- Add to cart and purchase
- Optional: Ratings and reviews

---

### 2. Tribal Head (Local Admin per Location)

Represents a tribal community in a specific region.

#### Capabilities:

- Add new products:
  - Name
  - Images
  - Price
  - Description
  - Story (MANDATORY)
  - Location tag
- View product status:
  - Pending
  - Approved
  - Rejected
- Edit/delete products (before approval)
- Participate in internal community chat

---

### 3. Super Admin

#### Responsibilities:

- Full CRUD on:
  - Products
  - Tribal head accounts
- Approve/reject product submissions
- Create and manage tribal head accounts (per location)
- Moderate chats
- View analytics:
  - Sales
  - Product performance
  - Tribal engagement

---

## 🔄 Product Workflow

1. Tribal head submits product
2. Status = `Pending`
3. Admin reviews:
   - Approve → Publish to customers
   - Reject → Send feedback
4. Only **approved products** are visible in customer UI

---

## 🌟 Core Features

### 📖 Storytelling (Critical Feature)

Each product must include:

- Origin story
- Cultural significance
- Production challenges

#### Additional:

- “Voices from the Community” section
- Support images and videos

---

### 💬 Community Module

- Internal chat system:
  - Tribal heads ↔ Admin
  - Tribal heads ↔ Tribal heads
- Group or location-based channels

---

### 📍 Location-Based Discovery

- Tag all products with location
- Allow filtering by region
- Promote region-based discovery

---

## 📱 UI/UX Requirements

- Mobile-first design (primary priority)
- Clean, modern UI
- Emotion-driven storytelling
- Accessible (WCAG basics)
- Fast loading and optimized

---

## ⚙️ Tech Stack

### Frontend

- Next.js (App Router)
- Tailwind CSS
- shadcn/ui

### Backend

- Next.js API routes or Server Actions
- PostgreSQL (Neon DB)
- Prisma ORM

### Authentication

- Role-based authentication (JWT or NextAuth)

### Storage

- Cloudinary or AWS S3 for images

---

## 🗄️ Database Design (High-Level)

### Tables:

#### Users

- id
- name
- email
- password
- role (customer / tribal_head / admin)
- location_id (nullable)

#### Products

- id
- name
- description
- story
- price
- status (pending / approved / rejected)
- created_by (user_id)
- location_id
- created_at

#### Locations

- id
- name
- region

#### Stories (optional if separated)

- id
- product_id
- content
- media_urls

#### Chats

- id
- sender_id
- receiver_id / group_id
- message
- timestamp

#### Orders

- id
- user_id
- total_amount
- status
- created_at

---

## 🧱 System Requirements

- Scalable architecture
- Clean code structure
- Modular components
- Secure APIs
- Input validation
- Error handling
- Logging

---

## 🚀 Deliverables

The system must include:

- Full architecture design
- Database schema (Prisma)
- API routes
- UI components (mobile-first)
- Role-based authentication
- Admin dashboard
- Tribal dashboard
- Customer-facing storefront

---

## 🎯 Key Goals

- Empower tribal communities economically
- Build transparency through storytelling
- Ensure high performance and scalability
- Deliver a seamless mobile experience

---

## ⚠️ Important Notes

- Do NOT skip storytelling features
- Do NOT expose unapproved products
- Ensure strict role-based access control
- Prioritize mobile UX over desktop
- Keep UI minimal but emotionally engaging

---

## ✅ Expected Outcome

A fully functional **social-impact eCommerce platform** that:

- Connects tribal communities to customers
- Shares authentic stories
- Enables fair and direct trade
