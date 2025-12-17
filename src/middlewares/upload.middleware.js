const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb)=>{
        cb(null,"uploads/")
    },
    filename: (req, file, cb)=>{

        const uniqueName = Date.now() + "-" + Math.round(Math.random()*1e9) + path.extname(file.originalname);
        cb(null, uniqueName)
    }
});

const filefilter = (req, file, cb)=>{
    if(
        file.mimetype === "image/jpeg" || file.mimetype === "image/png" || file.mimetype === "application/pdf"
    ){
        cb(null, true);
    } else {
        cb(new Error("File type not allowed"), false);
    }
};

const upload = multer({
    storage,filefilter,
    limits: {fileSize: 2 * 1024 * 1024}
})

module.exports = upload;