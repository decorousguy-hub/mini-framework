const items = require("../controllers/itemsController");

module.exports = (app) => {
  app.get("/items", items.getItems);
  app.get("/items/:id", items.getItem);
  app.post("/items", items.createItem);
  app.put("/items/:id", items.updateItem);
  app.delete("/items/:id", items.deleteItem);
};
