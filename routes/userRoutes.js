// const express = require("express");
// const router = express.Router();

// const {
//   register,
//   login,
//   getProfile
// } = require("../controllers/userController");

// const authMiddleware = require("../middleware/authMiddleware");

// // 🔒 SAFE WRAPPER (async + sync dono handle karega)
// const safe = (fn) => async (req, res, next) => {
//   try {
//     await fn(req, res, next);
//   } catch (err) {
//     console.error("CONTROLLER ERROR 👉", err);
//     res.status(500).json({
//       success: false,
//       message: "Server error in controller",
//       error: err.message
//     });
//   }
// };

// // ================= DEBUG ROUTE =================
// // 🔥 Isse check karo route load ho raha hai ya nahi
// router.get("/test", (req, res) => {
//   res.send("User route working ✅");
// });

// // ================= PUBLIC ROUTES =================

// router.post("/register", safe(register));
// router.post("/login", safe(login));

// // ================= PROTECTED ROUTES =================

// // ✅ ONLY TOKEN USER DATA
// router.get("/profile", authMiddleware, safe(getProfile));

// module.exports = router;


const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
  updateProfile,   // 🔥 add
  deleteProfile    // 🔥 add
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");

// 🔒 SAFE WRAPPER
const safe = (fn) => async (req, res, next) => {
  try {
    await fn(req, res, next);
  } catch (err) {
    console.error("CONTROLLER ERROR 👉", err);
    res.status(500).json({
      success: false,
      message: "Server error in controller",
      error: err.message
    });
  }
};

// ================= DEBUG ROUTE =================
router.get("/test", (req, res) => {
  res.send("User route working ✅");
});

// ================= PUBLIC ROUTES =================
router.post("/register", safe(register));
router.post("/login", safe(login));

// ================= PROTECTED ROUTES =================

// ✅ GET PROFILE
router.get("/profile", authMiddleware, safe(getProfile));

// 🔥 UPDATE PROFILE
router.put("/profile", authMiddleware, safe(updateProfile));

// 🔥 DELETE PROFILE
router.delete("/profile", authMiddleware, safe(deleteProfile));

module.exports = router;