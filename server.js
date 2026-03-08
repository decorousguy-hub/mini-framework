const App = require("./framework/app");
const itemsRoutes = require("./routes/itemsRoutes");

const app = new App();

itemsRoutes(app);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
