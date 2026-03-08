const { StringDecoder } = require("string_decoder");

function parseBody(req) {
  return new Promise((resolve) => {
    const decoder = new StringDecoder("utf8");
    let buffer = "";

    req.on("data", (chunk) => {
      buffer += decoder.write(chunk);
    });

    req.on("end", () => {
      buffer += decoder.end();

      try {
        resolve(JSON.parse(buffer));
      } catch {
        resolve({});
      }
    });
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

module.exports = {
  parseBody,
  sendJson,
};
