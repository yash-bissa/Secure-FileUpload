const fileModel = require("../models/file.model");

async function uploadFileController(req,res){
    try{
        if(!req.file){
            return res.status(400).json({
                message:"No file Found, file not uploaded"
            })
        }

        const file = await fileModel.create({
            user: req.user._id,
            filename: req.file.filename,
            path: req.file.path,
            mimetype: req.file.mimetype,
            size: req.file.size
        })

        res.status(201).json({
            message:"file uploaded succesfully",
            file
        })


    }catch (error) {
        console.error(error)
      res.status(500).json({
      message: "Server error"
    });
  }
}

module.exports = uploadFileController;