const fs = require("fs");

const requestHandler = (req,res) => {
     const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.end(`
      <form action="/message" method="POST">
        <label>Name:</label>
        <input type="text" name="UserName">
        <button type="submit">Add</button>
      </form>
    `);
  } else if (url === "/message" && method === "POST") {
    const dataChunks = [];

    req.on("data", chunk => {
      dataChunks.push(chunk);
    });

    req.on("end", () => {
      const combinedBuffer = Buffer.concat(dataChunks);
      console.log(combinedBuffer.toString());
      let value = combinedBuffer.toString().split("=")[1];
      console.log(value);

      fs.writeFile('value.txt',value,(err)=>{
      res.statusCode = 302; // redirect back to home
      res.setHeader("Location", "/");
      res.end();
    })

    });
  }else if(req.url === "/read"){
    fs.readFile('value.txt',(err,data)=>{
        console.log(data.toString());
        res.end(
            `<h1>${data.toString()}</h1>`);
    })
  }
    else {
    res.setHeader("Content-Type", "text/html");
    res.end("<h1>404 - Page Not Found</h1>");
  }
}

const anotherFunction = ()=>{
console.log("This is another function");
}
 

/*module.exports ={
 requestHandler,
 anotherFunction
};*/

/*module.exports = {
    handler: requestHandler,
    testFunction:anotherFunction
};*/

/*module.exports.handler = requestHandler;
module.exports.testFunction = anotherFunction;*/

exports.handler = requestHandler;
exports.testFunction = anotherFunction;