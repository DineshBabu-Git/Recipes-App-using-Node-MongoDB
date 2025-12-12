
# Recipes App

A simple CRUD application for managing Recipes - Built with Node.js, Express, and MongoDB.

-----------------------------------------------------------------------------------

## Overview

This project provides a RESTful API for creating, reading, updating, and deleting recipes. It uses an MVC (Model-View-Controller) architecture with Mongoose for database interactions.

-----------------------------------------------------------------------------------

## Features

- **Create Recipes**: Add new recipes with title, description, ingredients, cooking steps, and more
- **Read Recipes**: Retrieve all recipes or get a specific recipe by ID
- **Update Recipes**: Modify existing recipes
- **Delete Recipes**: Remove recipes from the database
- **Error Handling**: Comprehensive error handling middleware
- **Request Validation**: Input validation for recipe data

-----------------------------------------------------------------------------------

## 🛠 Tech Stack Used

- **Runtime**: Node.js
- **Web Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Development**: Nodemon (for auto-reload)
- **Logging**: Morgan
- **CORS**: Enabled for cross-origin requests
- **Validation**: Express-validator

-----------------------------------------------------------------------------------

## Installation Setup

1. Copy files into a folder, or clone repository.
2. Run `npm install`.
3. Create a `.env` file from `.env.example` and set `MONGODB_URI`.
4. Start the server:
   - `npm run dev` (with nodemon) or `npm start`.

-----------------------------------------------------------------------------------

## API Endpoints

Base URL: `http://localhost:3000/api/recipes`

- `POST /` — Create a recipe. Body: JSON with `title` (required), optional `description`, `ingredients` (array), `steps` (array), `servings`, `prepTimeMinutes`, `cookTimeMinutes`, `tags`.
- `GET /` — Get all recipes.
- `GET /:id` — Get a single recipe by ID.
- `PUT /:id` — Update a recipe by ID.
- `DELETE /:id` — Delete a recipe by ID.

-----------------------------------------------------------------------------------

## Recipe Schema

```javascript
{
  title: String (required, unique case-insensitive),
  description: String,
  ingredients: [{
    name: String (required),
    quantity: String
  }],
  steps: [String],
  servings: Number (min: 1),
  prepTimeMinutes: Number (min: 0),
  cookTimeMinutes: Number (min: 0),
  tags: [String],
  timestamps: true (createdAt, updatedAt)
}
```

-----------------------------------------------------------------------------------

## Postman

Import `postman_collection.json` into Postman. The collection contains samples for create/get/update/delete.

-----------------------------------------------------------------------------------

## Sample request / response examples

### Create recipe (request body)
{
  "title": "Tomato Pasta",
  "description": "A quick basic pasta",
  "ingredients": [{ "name": "Pasta", "quantity": "200g" }],
  "steps": ["Boil pasta", "Make sauce"],
  "servings": 2
}

### Create recipe (response)
{
  "success": true,
  "data": {
    "_id": "64f...",
    "title": "Tomato Pasta",
    "description": "A quick basic pasta",
    "ingredients": [ { "name": "Pasta", "quantity": "200g" } ],
    "steps": ["Boil pasta","Make sauce"],
    "servings": 2,
    "createdAt": "2025-11-21T00:00:00.000Z",
    "updatedAt": "2025-11-21T00:00:00.000Z",
    "__v": 0
  }
}

-------------------------------------------------------------------------------------

## Error Handling

- **400**: Bad Request (validation errors, missing required fields)
- **404**: Not Found (recipe doesn't exist)
- **500**: Server Error

-----------------------------------------------------------------------------------

## License

This project is open-source and free to use for educational and personal projects.

-----------------------------------------------------------------------------------