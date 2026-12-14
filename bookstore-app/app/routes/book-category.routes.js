module.exports = app => {
  const bookCategories = require("../controllers/book-category.controller.js");
  const router = require("express").Router();

  router.post("/", bookCategories.create);
  router.get("/", bookCategories.findAll);
  router.get("/:id/subcategories", bookCategories.findSubcategories);
  router.get("/:id", bookCategories.findOne);
  router.put("/:id", bookCategories.update);
  router.delete("/:id", bookCategories.delete);
  router.delete("/", bookCategories.deleteAll);

  app.use("/api/bookcategories", router);
};
