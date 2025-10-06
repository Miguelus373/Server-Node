import http from "http";
import { router } from "./router.js";

const port = 3000;
let counter = 0;
let products = [];

const server = http.createServer((request, response) => {
  request.counter = counter;
  request.products = products;

  router(request, response);

  counter++;
  products = request.products
});

server.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
