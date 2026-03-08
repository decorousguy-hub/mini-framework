const fs = require("fs");
const path = require("path");
const { parseBody, sendJson } = require("../framework/utils");

const filePath = path.join(__dirname, "../data/items.json");

function readItems() {
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath));
}

function saveItems(items) {
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
}

exports.getItems = (req, res) => {
  const items = readItems();

  sendJson(res, 200, {
    success: true,
    data: items,
  });
};

exports.getItem = (req, res) => {
  const items = readItems();
  const item = items.find((i) => i.id === req.params.id);

  if (!item) {
    return sendJson(res, 404, {
      success: false,
      message: "Item not found",
    });
  }

  sendJson(res, 200, { success: true, data: item });
};

exports.createItem = async (req, res) => {
  const body = await parseBody(req);

  const items = readItems();

  const newItem = {
    id: Date.now().toString(),
    name: body.name,
    price: body.price,
    size: body.size,
  };

  items.push(newItem);
  saveItems(items);

  sendJson(res, 201, {
    success: true,
    data: newItem,
  });
};

exports.updateItem = async (req, res) => {
  const body = await parseBody(req);

  const items = readItems();
  const index = items.findIndex((i) => i.id === req.params.id);

  if (index === -1) {
    return sendJson(res, 404, {
      success: false,
      message: "Item not found",
    });
  }

  items[index] = { ...items[index], ...body };

  saveItems(items);

  sendJson(res, 200, {
    success: true,
    data: items[index],
  });
};

exports.deleteItem = (req, res) => {
  let items = readItems();

  const item = items.find((i) => i.id === req.params.id);

  if (!item) {
    return sendJson(res, 404, {
      success: false,
      message: "Item not found",
    });
  }

  items = items.filter((i) => i.id !== req.params.id);

  saveItems(items);

  sendJson(res, 200, {
    success: true,
    message: "Item deleted",
  });
};
