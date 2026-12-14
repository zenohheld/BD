module.exports = app => {
  const books = require("../controllers/book.controller.js");
  const router = require("express").Router();

  router.post("/", books.create);
  router.get("/", books.findAll);

  // Raw SQL custom queries (Lab 12)
  router.get("/by-category/:categoryId", books.findByCategory);
  router.get("/by-author/:author", books.findByAuthor);
  router.get("/:id/categoryname", books.getBookCategoryName);
  router.get("/:id/category", books.getBookCategory);

  router.get("/:id", books.findOne);
  router.put("/:id", books.update);
  router.delete("/:id", books.delete);
  router.delete("/", books.deleteAll);

  app.use("/api/books", router);
};
