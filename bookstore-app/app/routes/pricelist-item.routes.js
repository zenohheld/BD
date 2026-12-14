module.exports = app => {
  const pricelistItems = require("../controllers/pricelist-item.controller.js");
  const router = require("express").Router();

  router.post("/", pricelistItems.create);
  router.get("/", pricelistItems.findAll);
  router.get("/:pricelistId/:bookId", pricelistItems.findOne);
  router.put("/:pricelistId/:bookId", pricelistItems.update);
  router.delete("/:pricelistId/:bookId", pricelistItems.delete);
  router.delete("/", pricelistItems.deleteAll);

  app.use("/api/pricelistitems", router);
};
