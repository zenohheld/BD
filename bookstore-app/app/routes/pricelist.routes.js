module.exports = app => {
  const pricelists = require("../controllers/pricelist.controller.js");
  const router = require("express").Router();

  router.post("/", pricelists.create);
  router.get("/", pricelists.findAll);
  router.get("/:id/books", pricelists.getPricelistBooks);
  router.get("/:id", pricelists.findOne);
  router.put("/:id", pricelists.update);
  router.delete("/:id", pricelists.delete);
  router.delete("/", pricelists.deleteAll);

  app.use("/api/pricelists", router);
};
