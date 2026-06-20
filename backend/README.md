# Book Management System - Backend

## Overview

A RESTful backend API for a Book Management System built using Node.js, Express.js, MongoDB, and Mongoose.

The system supports:

* User Authentication & Authorization
* Role-Based Access Control (RBAC)
* Book Management
* Review & Rating System
* Profile Management
* Admin Dashboard
* Cloudinary Image Uploads
* Soft Delete Functionality

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Joi Validation
* Cloudinary
* Multer
* bcryptjs

---

## Project Structure

src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── utils/
├── validations/
├── app.js
└── server.js

---

## Authentication APIs

### Register User

POST /api/auth/register

### Login User

POST /api/auth/login

### Logout User

POST /api/auth/logout

### Get Current User

GET /api/auth/me

### Change Password

PATCH /api/auth/change-password

---

## User APIs

### User Dashboard

GET /api/users/dashboard

### Update Profile

PATCH /api/users/profile

### Upload Profile Image

PATCH /api/users/profile-image

### Delete Own Account

DELETE /api/users/account

Soft delete implementation:

* isDeleted = true
* deletedAt = current timestamp

---

## Admin APIs

### Admin Dashboard

GET /api/admin/dashboard

Provides:

* Total Users
* Active Users
* Blocked Users
* Deleted Users
* Admin Count
* User Count
* Total Books
* Active Books
* Deleted Books
* Total Reviews

### Get All Users

GET /api/admin/users

Features:

* Pagination
* Search
* Role Filtering

### Get Single User

GET /api/admin/users/:id

### Change User Role

PATCH /api/admin/users/:id/role

Supported Roles:

* USER
* ADMIN

### Block User

PATCH /api/admin/users/:id/block

### Unblock User

PATCH /api/admin/users/:id/unblock

### Delete User

DELETE /api/admin/users/:id

---

## Book APIs

### Create Book

POST /api/books

Features:

* Upload Book Cover
* Cloudinary Integration

### Get All Books

GET /api/books

### Get Single Book

GET /api/books/:id

### Update Book

PATCH /api/books/:id

### Delete Book

DELETE /api/books/:id

Soft Delete:

* isDeleted = true
* deletedAt stored

### Restore Book

PATCH /api/books/:id/restore

### Get Deleted Books

GET /api/books/deleted

---

## Review APIs

### Create Review

POST /api/reviews/:bookId

### Get Book Reviews

GET /api/reviews/book/:bookId

### Update Review

PATCH /api/reviews/:reviewId

### Delete Review

DELETE /api/reviews/:reviewId

Features:

* One review per user per book
* Rating range: 1 to 5
* Decimal ratings supported (e.g. 4.5)
* Auto Rating Calculation

---

## Book Rating System

Whenever a review is:

* Created
* Updated
* Deleted

The system automatically recalculates:

* avgRating
* totalRatings

Stored inside Book document.

Example:

avgRating: 4.5
totalRatings: 10

---

## Security Features

### Authentication

JWT-based authentication

### Authorization

Role-Based Access Control

Roles:

* USER
* ADMIN

### Password Security

Passwords hashed using bcryptjs.

### Validation

All request payloads validated using Joi.

---

## Image Uploads

Cloudinary used for:

* User Profile Images
* Book Cover Images

Stored fields:

profileImage:

* publicId
* url

coverImage:

* publicId
* url

---

## Database Models

### User

Fields:

* name
* email
* mobile
* password
* role
* profileImage
* isBlocked
* isDeleted
* deletedAt

### Book

Fields:

* title
* author
* description
* category
* coverImage
* avgRating
* totalRatings
* createdBy
* isDeleted
* deletedAt

### Review

Fields:

* user
* book
* rating
* comment

---

## Future Enhancements

* Borrow / Return System
* Swagger Documentation
* Rate Limiting
* Notification System
* Fine Management
* Book Search Optimization

---

## Author

Mayank Srivastava

Backend Project built for learning scalable MERN stack development and backend architecture.
