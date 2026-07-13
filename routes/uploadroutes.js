import express from "express";
import multer from "multer";
import XLSX from "xlsx";
import { classifyInfluencer } from "../utils/classifier.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// Upload Route
router.post("/upload", upload.single("file"), (req, res) => {
  try {
    // Read uploaded Excel/CSV
    const workbook = XLSX.readFile(req.file.path);

    const sheetName = workbook.SheetNames[0];

    const sheet = workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json(sheet);

    // Read criteria from frontend
    let criteria = {};

    if (req.body.criteria) {
      criteria = JSON.parse(req.body.criteria);
    }

    console.log("Criteria:", criteria);

    // Classify every influencer
    const result = data.map((item) =>
      classifyInfluencer(item, criteria)
    );

    res.json(result);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Something went wrong",
    });
  }
});

export default router;