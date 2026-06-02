
const mongoose = require('mongoose');

const imageSchema= new  mongoose.Schema({
    image: String,
    caption: String
})
const  imageModel= mongoose.model("post",imageSchema);
module.exports=imageModel;