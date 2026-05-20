const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");

require("dotenv").config();

const app=express();

app.use(cors());
app.use(express.json());
app.use(
"/auth",
require("./routes/authRoute")
);


mongoose.connect(process.env.MONGO_URL)
.then(()=>{

console.log("MongoDB Connected");

})
.catch((err)=>{

console.log(err);

});

app.use(
"/api",
require("./routes/weatherRoute")
);

app.listen(
5000,
()=>{

console.log(
"Server running on 5000"
);

}
);