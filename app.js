const express = require("express");
const app = express();
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./app/config/swagger");
const DataBaseConnection = require("./app/config/dbconfig");

app.use(express.json());
DataBaseConnection();

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const productRoute = require("./app/routes/product.routes");
app.use("/api", productRoute);

const port = 4000;
app.listen(port, (err) => {
  if (err) {
    console.log("Unable to run the server!");
  } else {
    console.log(`server is running in the port: ${port}`);
  }
});