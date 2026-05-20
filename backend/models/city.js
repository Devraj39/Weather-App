const mongoose=require("mongoose");

const citySchema=new mongoose.Schema({

    city:{
        type:String,
        required:true
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

});

module.exports=
mongoose.model(
"City",
citySchema
);