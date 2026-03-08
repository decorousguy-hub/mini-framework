const { parse } = require("url");

class Router {
  constructor() {
    this.routes = [];
  }

  register(method, path, handler) {
    this.routes.push({ method, path, handler });
  }

  matchPath(routePath, requestPath) {
    const routeParts = routePath.split("/");
    const reqParts = requestPath.split("/");

    if (routeParts.length !== reqParts.length) return null;

    const params = {};

    for (let i = 0; i < routeParts.length; i++) {
      if (routeParts[i].startsWith(":")) {
        const key = routeParts[i].slice(1);
        params[key] = reqParts[i];
      } else if (routeParts[i] !== reqParts[i]) {
        return null;
      }
    }

    return params;
  }

  async handle(req, res) {
    const parsedUrl = parse(req.url, true);
    const pathname = parsedUrl.pathname;

    for (let route of this.routes) {
      if (route.method === req.method) {
        const params = this.matchPath(route.path, pathname);

        if (params) {
          req.params = params;
          req.query = parsedUrl.query;

          return route.handler(req, res);
        }
      }
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: false, message: "Route Not Found" }));
  }
}

module.exports = Router;
