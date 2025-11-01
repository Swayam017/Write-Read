const http = require("http");
const routes = require("./routes");

//routes.anotherFunction();
routes.testFunction();
const server = http.createServer(routes) ;

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
