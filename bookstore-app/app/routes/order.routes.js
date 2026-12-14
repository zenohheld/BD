module.exports = app => {
  const orders = require("../controllers/order.controller.js");
  const router = require("express").Router();

  router.post("/", orders.create);
  router.get("/", orders.findAll);
  router.get("/by-customer/:customerId", orders.findByCustomer);
  router.get("/:id/details", orders.getOrderDetails);
  router.get("/:id", orders.findOne);
  router.put("/:id", orders.update);
  router.delete("/:id", orders.delete);
  router.delete("/", orders.deleteAll);

  app.use("/api/orders", router);
};
