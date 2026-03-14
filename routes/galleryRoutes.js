const express = require("express");
const router = express.Router();
const {
  addGallery,
  getGallery,
  getimage,updateimage,deleteGallery
} = require("../controllers/galleryController");
const upload =require("../middleware/uploadMiddleware")
router.post("/addGallery",upload,addGallery)
router.get("/getGallery",getGallery)
router.get("/getGallery/:id",getimage)
router.put("/updateGallery/:id",upload,updateimage)
router.delete("/deleteGallery/:id",deleteGallery)
module.exports=router