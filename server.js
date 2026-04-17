const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const app = express();

const uploadPath = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const uploadManyFiles = multer({
    storage: storage,
    limits: {
        files: 17 // ⚠️ QUAN TRỌNG
    }
}).array("many-files", 17); // ⚠️ name phải trùng HTML

app.get("/", (req, res) => {
    res.send(`
        <h2>Upload tối đa 17 file</h2>
        <form action="/upload" method="post" enctype="multipart/form-data">
            <input type="file" name="many-files" multiple />
            <br><br>
            <button type="submit">Upload</button>
        </form>
    `);
});

app.post("/upload", (req, res) => {
    uploadManyFiles(req, res, (err) => {

        if (err instanceof multer.MulterError) {
            if (err.code === "LIMIT_FILE_COUNT") {
                return res.send("Chỉ được upload tối đa 17 file!");
            }
            return res.send("Lỗi Multer: " + err.message);
        }

        if (err) {
            return res.send("Lỗi upload!");
        }

        
        res.send("Upload nhiều file thành công!");
    });
});

app.listen(8017, () => {
    console.log("Server chạy tại http://localhost:8017");
});