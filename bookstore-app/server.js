require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

const corsOptions = {
  origin: "*"
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.NODE_DOCKER_PORT || 8080;

// Swagger OpenAPI 3.0 setup (Lab 13)
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Bookstore-APP API",
      version: "1.0.0",
      description: "REST API документация информационной системы «Книжный магазин» (Node.js + Express + Sequelize + PostgreSQL)"
    },
    servers: [
      {
        url: `http://localhost:${process.env.NODE_LOCAL_PORT || PORT}`
      }
    ]
  },
  apis: ["./app/routes/*.routes.js"]
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.get("/api-docs.json", (req, res) => res.json(swaggerDocs));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

app.get("/", (req, res) => {
  res.json({ message: "Welcome to bookstore-app application." });
});

require("./app/routes/book-category.routes")(app);
require("./app/routes/book.routes")(app);
require("./app/routes/customer.routes")(app);
require("./app/routes/pricelist.routes")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/pricelist-item.routes")(app);
require("./app/routes/order-item.routes")(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
