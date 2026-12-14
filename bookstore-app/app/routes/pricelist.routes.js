/**
 * @swagger
 * components:
 *   schemas:
 *     Pricelist:
 *       type: object
 *       required: [category]
 *       properties:
 *         id: { type: integer, example: 1 }
 *         category: { type: string, example: Розничный прайс-лист }
 *         plDate: { type: string, format: date, example: "2026-12-01" }
 *         isActive: { type: boolean, example: true }
 * tags:
 *   name: Pricelists
 *   description: Управление списками цен (прайс-листами)
 */
module.exports = app => {
  const pricelists = require("../controllers/pricelist.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * /api/pricelists:
   *   post:
   *     summary: Создать прайс-лист
   *     tags: [Pricelists]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Pricelist'
   *     responses:
   *       201: { description: Прайс-лист создан }
   *   get:
   *     summary: Получить все прайс-листы
   *     tags: [Pricelists]
   *     responses:
   *       200: { description: Список прайс-листов }
   *   delete:
   *     summary: Удалить все прайс-листы
   *     tags: [Pricelists]
   *     responses:
   *       200: { description: Прайс-листы удалены }
   */
  router.post("/", pricelists.create);
  router.get("/", pricelists.findAll);

  /**
   * @swagger
   * /api/pricelists/{id}/books:
   *   get:
   *     summary: Получить книги и итоговые цены в прайс-листе (raw SQL)
   *     tags: [Pricelists]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Каталог книг с ценами и скидками }
   */
  router.get("/:id/books", pricelists.getPricelistBooks);

  /**
   * @swagger
   * /api/pricelists/{id}:
   *   get:
   *     summary: Получить прайс-лист по ID
   *     tags: [Pricelists]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Объект прайс-листа }
   *   put:
   *     summary: Обновить прайс-лист по ID
   *     tags: [Pricelists]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Pricelist'
   *     responses:
   *       200: { description: Прайс-лист обновлён }
   *   delete:
   *     summary: Удалить прайс-лист по ID
   *     tags: [Pricelists]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Прайс-лист удалён }
   */
  router.get("/:id", pricelists.findOne);
  router.put("/:id", pricelists.update);
  router.delete("/:id", pricelists.delete);
  router.delete("/", pricelists.deleteAll);

  app.use("/api/pricelists", router);
};
