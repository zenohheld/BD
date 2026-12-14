/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       required:
 *         - title
 *         - isbn
 *         - author
 *         - publisher
 *         - publishYear
 *         - categoryId
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         title:
 *           type: string
 *           example: Мастер и Маргарита
 *         isbn:
 *           type: string
 *           example: 978-5-17-090624-6
 *         author:
 *           type: string
 *           example: Михаил Булгаков
 *         publisher:
 *           type: string
 *           example: АСТ
 *         publishYear:
 *           type: integer
 *           example: 2022
 *         pagesCount:
 *           type: integer
 *           example: 480
 *         description:
 *           type: string
 *           example: Классический роман XX века
 *         categoryId:
 *           type: integer
 *           example: 2
 * tags:
 *   name: Books
 *   description: Управление каталогом книг и аналитические запросы
 */
module.exports = app => {
  const books = require("../controllers/book.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * /api/books:
   *   post:
   *     summary: Создать новую книгу
   *     tags: [Books]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Book'
   *     responses:
   *       201:
   *         description: Книга создана
   */
  router.post("/", books.create);

  /**
   * @swagger
   * /api/books:
   *   get:
   *     summary: Получить список всех книг
   *     tags: [Books]
   *     parameters:
   *       - in: query
   *         name: title
   *         schema:
   *           type: string
   *         description: Поиск по части названия
   *     responses:
   *       200:
   *         description: Список книг
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Book'
   */
  router.get("/", books.findAll);

  /**
   * @swagger
   * /api/books/paged:
   *   get:
   *     summary: Постраничная выгрузка каталога книг (Pager)
   *     tags: [Books]
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *           default: 1
   *         description: Номер страницы
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *           default: 10
   *         description: Размер страницы
   *     responses:
   *       200:
   *         description: Страница списка книг и метаданные пагинации
   */
  router.get("/paged", books.findAllPaged);

  /**
   * @swagger
   * /api/books/by-category/{categoryId}:
   *   get:
   *     summary: Получить все книги заданной категории (raw SQL)
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: categoryId
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Список книг выбранной категории
   */
  router.get("/by-category/:categoryId", books.findByCategory);

  /**
   * @swagger
   * /api/books/by-author/{author}:
   *   get:
   *     summary: Поиск книг по автору (raw SQL ILIKE)
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: author
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Найденные книги автора
   */
  router.get("/by-author/:author", books.findByAuthor);

  /**
   * @swagger
   * /api/books/{id}/categoryname:
   *   get:
   *     summary: Получить название категории книги по ID (raw SQL)
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Название категории книги
   */
  router.get("/:id/categoryname", books.getBookCategoryName);

  /**
   * @swagger
   * /api/books/{id}/category:
   *   get:
   *     summary: Получить полный объект категории книги по ID (raw SQL + mapToModel)
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект категории книги
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/BookCategory'
   */
  router.get("/:id/category", books.getBookCategory);

  /**
   * @swagger
   * /api/books/{id}:
   *   get:
   *     summary: Получить книгу по идентификатору
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Объект книги
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Book'
   */
  router.get("/:id", books.findOne);

  /**
   * @swagger
   * /api/books/{id}:
   *   put:
   *     summary: Обновить данные книги по ID
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Book'
   *     responses:
   *       200:
   *         description: Книга обновлена
   */
  router.put("/:id", books.update);

  /**
   * @swagger
   * /api/books/{id}:
   *   delete:
   *     summary: Удалить книгу по ID
   *     tags: [Books]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Книга удалена
   */
  router.delete("/:id", books.delete);

  /**
   * @swagger
   * /api/books:
   *   delete:
   *     summary: Удалить все книги
   *     tags: [Books]
   *     responses:
   *       200:
   *         description: Все книги удалены
   */
  router.delete("/", books.deleteAll);

  app.use("/api/books", router);
};
