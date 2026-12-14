module.exports = app => {
  const orderItems = require("../controllers/order-item.controller.js");
  const router = require("express").Router();

  router.post("/", orderItems.create);
  router.get("/", orderItems.findAll);
  router.get("/:orderId/:bookId", orderItems.findOne);
  router.put("/:orderId/:bookId", orderItems.update);
  router.delete("/:orderId/:bookId", orderItems.delete);
  router.delete("/", orderItems.deleteAll);

  app.use("/api/orderitems", router);
};
