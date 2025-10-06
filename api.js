import { parser } from "./parser.js";

export const home = async (request, response) => {
  const count = request.counter;
  const fiboNum = fibo(count);
  const random = Math.floor(Math.random() * 1000);

  const method = request.method;

  response.writeHead(200, {
    type: "application/json",
  });

  switch (method) {
    case "GET":
      response.write(
        JSON.stringify({ method: "GET", fibonacci: fiboNum, random })
      );
      break;
    case "POST":
      const data = await parser(request);
      console.log(data);
      response.write(
        JSON.stringify({ method: "POST", fibonacci: fiboNum, random })
      );
      break;
  }

  response.end();
};

export const products = async (req, res) => {
  const body = { message: "Solicitud a Products!" };

  if (req.method == "POST") {
    const data = await parser(req);
    req.products.push(data);

    body["message"] = "Producto agregado!";
    body["producto"] = data;
  } else {
    body["productos"] = req.products;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify(body));
  res.end();
};

const fibo = (n) => {
  if (n < 0) return;

  const arr = [1, 2];

  if (n < 2) {
    return arr[n];
  }

  for (let i = 2; i <= n; i++) {
    arr.push(arr[i - 2] + arr[i - 1]);
  }

  return arr[arr.length - 1];
};
