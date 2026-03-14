const express = require("express");
const notifyRoutes = require("./routes/notify");

const app = express();

app.use(express.json());

app.use("/", notifyRoutes);

app.get("/health",(req,res)=>{
res.status(200).json({status:"ok"})
})

app.listen(3000,()=>{
console.log("API running on port 3000")
})