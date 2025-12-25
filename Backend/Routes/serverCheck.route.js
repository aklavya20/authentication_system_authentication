const express = require("express");
const path = require("path");
const router = path.join(__dirname, "../path.js");
const { utilsFileUpload } = require(router);
const fileUpload = require(utilsFileUpload);
const serverCheckRoute = express.Router();
const uploadfile = fileUpload("Uploads", 6);

serverCheckRoute.get("/", (req, res) => {
  res.status(200).json({
    msg: "Server is Up and Running",
    data: `StatusCode:${res.statusCode}, IP:${req.ip}`,
  });
});

serverCheckRoute.post("/check", (req, res) => {
  res.send(`${req.body}`);
});

serverCheckRoute.post("/json", (req, res) => {
  res.json(req.body);
});

serverCheckRoute.post("/file-upload", uploadfile.single("file"), (req, res) => {
  res.json({
    msg: "File Uploaded Successfully",
    data: req.file,
  });
});

module.exports = serverCheckRoute;
