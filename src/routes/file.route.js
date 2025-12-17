const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");
const  uploadFileController  = require("../controllers/file.controller");

router.post("/upload",
    authMiddleware,
    upload.single("file"),
    uploadFileController
);

module.exports = router;