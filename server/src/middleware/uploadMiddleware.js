const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    const basename = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9]/g, '_');
    cb(null, `${basename}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  // Cho phép pdf, doc, docx, zip, rar, txt, images
  const allowedExtensions = /jpeg|jpg|png|gif|pdf|doc|docx|ppt|pptx|zip|rar|txt/;
  const ext = path.extname(file.originalname).toLowerCase().slice(1);
  if (allowedExtensions.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Định dạng tệp không được hỗ trợ (chỉ chấp nhận PDF, Word, Ảnh, Zip, PPT, TXT)'), false);
  }
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // Giới hạn 25MB
  fileFilter: fileFilter,
});

module.exports = upload;
