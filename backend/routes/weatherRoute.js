const express=require("express");
const axios=require("axios");

const City=require("../models/City");

const router=express.Router();

router.get("/weather",async(req,res)=>{

try{

const city=req.query.city;

const response=await axios.get(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`

);

await City.create({

city:city

});

res.json(response.data);

}

catch(err){

console.log(
err.response?.data ||
err.message
);

res.status(500).json({

message:"Error fetching weather"

});

}

});

router.get("/history",async(req,res)=>{

try{

const history=
await City.find()
.sort({createdAt:-1})
.limit(5);

res.json(history);

}

catch(err){

console.log(err);

}

});
router.delete("/history",async(req,res)=>{

try{

await City.deleteMany({});

res.json({

message:"History deleted"

});

}
catch(err){

console.log(err);

res.status(500).json({

message:"Error deleting history"

});

}

});
module.exports=router;