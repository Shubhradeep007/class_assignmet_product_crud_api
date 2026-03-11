# Product CRUD API

A backend RESTful API built with **Express.js** and **MongoDB** to manage products (Create, Read, Update, Delete). This API handles basic operations for managing product data in a store or inventory system.

## 🚀 Tech Stack

- **Backend Framework:** Express.js (Node.js)
- **Database:** MongoDB (Mongoose ODM)
- **Environment Variables:** dotenv
- **API Documentation:** Swagger UI (swagger-ui-express, swagger-jsdoc)
- **Development Tool:** Nodemon

## 📦 Features

- **Create Product:** Add a new product to the inventory.
- **Read All Products:** Retrieve a list of all products.
- **Read Single Product:** Retrieve details of a specific product by its ID.
- **Update Product:** Modify details of an existing product.
- **Delete Product:** Remove a product from the inventory.

## 🛠️ Project Structure

```text
├── app/
│   ├── config/          # Database and Swagger configuration
│   ├── controller/      # Request handlers for product routes
│   ├── model/           # Mongoose schemas (Product schema)
│   └── routes/          # Express routing (API endpoints)
├── app.js               # Application entry point
├── package.json         # Project metadata and dependencies
└── .env                 # Environment variables (DB URL, Port)
```

## 📋 Database Model (Product Schema)

| Field | Type | Description | Required / Default |
| :--- | :--- | :--- | :--- |
| `name` | String | Name of the product | **Yes** |
| `description` | String | Description of the product | No |
| `price` | Number | Price of the product | **Yes** |
| `category` | String | Category of the product | No |
| `inStock` | Boolean | Availability status | Default: `true` |
| `createdAt` | Date | Timestamp of product creation| Default: `Date.now` |

## ⚙️ How to Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- A MongoDB cluster or a local MongoDB server.

### Installation

1. **Clone the repository** (if applicable):
   ```bash
   git clone <your-repository-url>
   cd class_assignmet_product_crud_api
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the application**:
   - For development (using nodemon):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```
   The server will start on `http://localhost:4000`.

## 📖 API Documentation (Swagger)

The API comes with built-in Swagger documentation.

To access it, start the server and navigate to:
```
http://localhost:4000/api-docs
```

## 📡 API Endpoints Summary

### 1. Create a Product
- **Endpoint:** `POST /api/products`
- **Request Body (Example):**
  ```json
  {
    "name": "Laptop",
    "description": "Gaming Laptop",
    "price": 1200,
    "category": "Electronics",
    "inStock": true
  }
  ```

### 2. Get All Products
- **Endpoint:** `GET /api/products`
- **Response Structure:** Array of product objects.

### 3. Get a Product by ID
- **Endpoint:** `GET /api/products/:id`

### 4. Update a Product
- **Endpoint:** `PUT /api/products/:id`
- **Request Body (Fields to update):**
  ```json
  {
    "price": 1100,
    "inStock": false
  }
  ```

### 5. Delete a Product
- **Endpoint:** `DELETE /api/products/:id`
