const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/ask", async (req,res)=>{

 let prompt = req.body.prompt;

 let reply = "Water your rose plant every 2 days";

 res.json({
   reply: reply
 });

});

app.listen(3000,()=>{
 console.log("Server running");
});