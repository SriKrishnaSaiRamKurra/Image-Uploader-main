const express= require('express');
const app=express();
const multer= require('multer');
const cors=require('cors');

const uploadFile= require('./services/storage.service');
const imageModel=require('./models/image.model');
app.use(express.json());
app.use(cors());
const upload= multer({storage:multer.memoryStorage()});

app.post('/create-image',upload.single("image") ,async(req,res)=>{
        const result= await uploadFile(req.file.buffer);
              const post= await imageModel.create({
                  image: result.url,
                  caption: req.body.caption
              })
              await post.save();
              return res.status(201).json({
                message:"Post created",
                 post
              })
});

app.get('/get-image',async(req,res)=>{
  const post= await imageModel.find()
  res.status(200).json({
    message:"image fetched",
    post
  })
})



module.exports=app;