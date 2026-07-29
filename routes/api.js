const express = require("express");
const router = express.Router();

const genreController = require("../controller/genreController");
const komikController = require("../controller/komikController");
const userController = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", userController.registerUser);
router.post("/login", userController.login);

// Public
router.get("/komik", komikController.getAllKomik);
router.get("/komik/:id", komikController.getKomikById);

// Protected
router.post("/komik", authMiddleware, komikController.createKomik);
router.put("/komik/:id", authMiddleware, komikController.updateKomik);
router.delete("/komik/:id", authMiddleware, komikController.deleteKomik);

router.post("/genre", authMiddleware, genreController.create);
router.get("/genre", authMiddleware, genreController.getAll);
router.put("/genre/:id", authMiddleware, genreController.update);

router.delete("/genre/:id", authMiddleware, genreController.delete);
module.exports = router;