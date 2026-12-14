/**
 * @swagger
 * components:
 *   schemas:
 *     Customer:
 *       type: object
 *       required: [fullName, email, phone]
 *       properties:
 *         id: { type: integer, example: 1 }
 *         fullName: { type: string, example: Кайко Алим }
 *         email: { type: string, example: alim.kaiko@example.com }
 *         phone: { type: string, example: "+7-999-123-45-67" }
 *         deliveryAddress: { type: string, example: "г. Москва, ул. Книжная, д. 10" }
 *         regDate: { type: string, format: date, example: "2026-12-01" }
 * tags:
 *   name: Customers
 *   description: Управление покупателями книжного магазина
 */
module.exports = app => {
  const customers = require("../controllers/customer.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * /api/customers:
   *   post:
   *     summary: Зарегистрировать покупателя
   *     tags: [Customers]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       201: { description: Покупатель создан }
   *   get:
   *     summary: Получить список всех покупателей
   *     tags: [Customers]
   *     responses:
   *       200: { description: Список покупателей }
   *   delete:
   *     summary: Удалить всех покупателей
   *     tags: [Customers]
   *     responses:
   *       200: { description: Покупатели удалены }
   */
  router.post("/", customers.create);
  router.get("/", customers.findAll);

  /**
   * @swagger
   * /api/customers/{id}:
   *   get:
   *     summary: Получить покупателя по ID
   *     tags: [Customers]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Объект покупателя }
   *   put:
   *     summary: Обновить покупателя по ID
   *     tags: [Customers]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       200: { description: Покупатель обновлён }
   *   delete:
   *     summary: Удалить покупателя по ID
   *     tags: [Customers]
   *     parameters:
   *       - { in: path, name: id, required: true, schema: { type: integer } }
   *     responses:
   *       200: { description: Покупатель удалён }
   */
  router.get("/:id", customers.findOne);
  router.put("/:id", customers.update);
  router.delete("/:id", customers.delete);
  router.delete("/", customers.deleteAll);

  app.use("/api/customers", router);
};
