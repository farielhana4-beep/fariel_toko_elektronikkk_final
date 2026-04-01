import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import path from "path";

// storage setting
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, uuidv4() + ext);
  },
});

// filter hanya gambar
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) cb(null, true);
  else cb(new Error("File harus gambar!"), false);
};

const upload = multer({
  storage,
  fileFilter,
});

export default upload;