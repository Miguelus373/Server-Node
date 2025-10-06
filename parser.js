export const parser = (request) =>
  new Promise((resolve, reject) => {
    const chunks = [];

    request.on("data", (chunk) => {
      chunks.push(chunk);
    });

    request.on("end", () => {
      const data = Buffer.concat(chunks).toString();

      try {
        const json = JSON.parse(data)
        resolve(json);
      } catch (error) {
        reject(error);
      }
    });
  });
