# Blogging Platform (Blogging-Platform)

This is a simple, dynamic blog platform built with **Node.js** and **Express**. It uses an in-memory "database" (JavaScript arrays) to store user and post data, making it a great project for learning RESTful routing and user authentication.

---

## Core Technologies

* **Backend:** Node.js, Express.js
* **Templating:** EJS (Embedded JavaScript)
* **Authentication:** `express-session` for managing login state and `bcrypt` for password hashing
* **Database:** In-memory JavaScript arrays (no external database required)
* **Utilities:**

  * `method-override`: To use HTTP verbs like `PATCH` and `DELETE` from HTML forms
  * `uuid`: To generate unique IDs for new posts and users

---

## Features

* **Full CRUD for Posts:** Users can **C**reate, **R**ead, **U**pdate, and **D**elete their own blog posts.
* **User Authentication:**

  * Users can sign up for a new account.
  * Users can log in and log out.
  * The site header updates dynamically to show the logged-in user.
* **Authorization:**

  * Any visitor can view all posts.
  * Only logged-in users can create new posts.
  * Only the author of a post can see and use the **Edit** and **Delete** buttons for that post.
* **RESTful Routing:** The app follows REST conventions for clean and predictable URLs (e.g., `GET /posts`, `POST /posts`, `GET /posts/:id/edit`).
* **Custom Styling:** Includes a simple `style.css` with a Reddit-style two-column layout.

---

## How to Run This Project Locally

1. **Clone the repository:**

```bash
git clone..
```

2. **Navigate into the project folder:**

```bash
cd REST_CLASS
```

3. **Install dependencies:**

```bash
npm install
```

4. **Run the server:**

```bash
node index.js
```

5. **Open the app in your browser**

---

This project is a great starting point for beginners learning about **Express routing**, **sessions**, and **EJS templates** in Node.js.
