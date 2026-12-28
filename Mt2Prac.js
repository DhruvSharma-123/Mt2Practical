const express=require("express");
const app=express();


app.get("/",(req,res)=>{
    res.send("Data fetched")
})

app.post("/",(req,res)=>{
    res.send("Data Send")
})

app.put("/",(req,res)=>{
    res.send("Data Update")
})

app.delete("/",(req,res)=>{
    res.send("Data Delete")
})

app.listen(3000,()=>{
    console.log("Done")
});

