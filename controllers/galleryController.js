const Gallery = require("../models/Gallery");
const {
  addGalleryValidation,
} = require("../controllers/validation/galleryValidation");
const addGallery = async (req, res) => {
  try {
    const { error, value } = addGalleryValidation.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      return res.status(400).json({
        errors: error.details.map((e) => e.message),
      });
    }
    const { title } = value;
    if (!req.file)
      return res.status(400).json({ msg: "please add gallery image" });
        value.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;


    const gallery = await Gallery.create(value);
     res.status(201).json({
       msg: "Gallery added successfully",
       gallery,
     });

  } catch (error) {
    res.status(500).json({ msg: `${error.message}` });
  }
};
const getGallery=async (req,res) => {
    try {
        const gallery = await Gallery.find().select("image");
        if (!gallery) return res.status(404).json({ msg: "gallery not found" });
        //count gallery
        const count = await Gallery.countDocuments();
        res.status(200).json({
          success: true,
          msg: "gallery fetched successfully",
          totalgallery: count,
          data: gallery,
        });
    } catch (error) {
         res.status(500).json({ msg: `Server Error ${error.message}`});
    }
}
const getimage = async (req, res) => {
  try {
    const { id } = req.params;
    const image = await Gallery.findById(id).select("image");
    if (!image) return res.status(404).json({ msg: "image not found" });

    res.status(200).json({
      success: true,
      msg: "image fetched successfully",
      data: image.image,
    });
  } catch (error) {
    res.status(500).json({ msg: `Server Error: ${error.message}` });
  }
};
const updateimage = async (req, res) => {
  try {
    const { id } = req.params;
        const { title } = req.body;
    if (!req.file) return res.status(400).json({ msg: "No image uploaded" });
    const updated = await Gallery.findByIdAndUpdate(
      id,
      {image :`${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`,title},
      { new: true }, // return the updated document
    );

    if (!updated) return res.status(404).json({ msg: "Gallery not found" });

    res.status(200).json({
      success: true,
      msg: "Image updated successfully",
      data: updated, 
    });
  } catch (error) {
    res.status(500).json({ msg: `Server Error: ${error.message}` });
  }
};
const deleteGallery=async (req,res) => {
    try {
        const {id}=req.params;
    const gallery = await Gallery.findByIdAndDelete(id);
           res.status(200).json({
             success: true,
             msg: "gallery deleted successfully",
           });
    } catch (error) {
    res.status(500).json({ msg: `Server Error: ${error.message}` });
    }
}
module.exports = {
  addGallery,
  getGallery,
  getimage,
  updateimage,
  deleteGallery
};
