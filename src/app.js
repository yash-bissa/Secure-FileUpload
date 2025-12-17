const express = require("express");
const cookieParser = require("cookie-parser");
const fileRoutes = require("./routes/file.route")
const authRoutes = require('../src/routes/auth.route');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',authRoutes);
app.use("/api/files",fileRoutes)

module.exports = app;
