const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Product CRUD API",
      version: "1.0.0",
      description: "A simple Product CRUD API with Swagger documentation",
      contact: {
        name: "Shubhradeep Bose",
        email: "shubhradeepbose79@gmail.com",
      },
    },
    servers: [
      {
        url: "http://localhost:4000",
        description: "Development Server",
      },
    ],
  },
  apis: ["./app/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;
