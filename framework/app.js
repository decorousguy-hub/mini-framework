const http = require("http");
const Router = require("./router");

class App {
  constructor() {
    this.router = new Router();
  }

  get(path, handler) {
    this.router.register("GET", path, handler);
  }

  post(path, handler) {
    this.router.register("POST", path, handler);
  }

  put(path, handler) {
    this.router.register("PUT", path, handler);
  }

  delete(path, handler) {
    this.router.register("DELETE", path, handler);
  }

  listen(port, callback) {
    const server = http.createServer(async (req, res) => {
      try {
        await this.router.handle(req, res);
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, message: "Server Error" }));
      }
    });

    server.listen(port, callback);
  }
}

module.exports = App;
