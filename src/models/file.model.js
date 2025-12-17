const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"user",
            required:true
        },
        filename: String,
        path: String,
        mimetype: String,
        size: Number
    },
    {timestamps: true}
);

const fileModel = mongoose.model("file",fileSchema);

module.exports = fileModel;