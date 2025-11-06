 const http=require("http");
 const fs= require("fs");
 const path=require("path");

  const PORT=2000;
  const hostname="localhost";
  // const home=fs.readFileSync(path.join(__dirname,"./index.html") ,"utf-8");
  const home = fs.readFileSync(path.join(__dirname, "./index.html"), "utf-8");

  

  const server=http.createServer((req,res)=>{
  if(req.url==="/"){
     return res.end(home);
  }
 if(req.url==="/about"){
     return  res.end("<h1>About Page </h1>");
    }

   else if(req.url==="/service"){
      return res.end("<h1>Service  Page</h1>");
    }
    else{
      return res.end("<h1> 404 page not found </h1>");
    }
  });

  server.listen(PORT, hostname,()=>{
    console.log(`server is working on http://${hostname}:${PORT}`);
  });