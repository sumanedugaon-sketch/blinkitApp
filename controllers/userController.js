// const User = require("../models/User");

// exports.register = (req, res) => {

//   User.register(req.body, (err, result) => {

//     if (err) {
//       return res.status(500).json(err);
//     }

//     res.json({
//       message: "User Registered"
//     });

//   });

// };

// exports.getUsers = (req, res) => {

//   User.getAll((err, result) => {

//     if (err) {
//       return res.status(500).json(err);
//     }

//     res.json(result);

//   });

// };

// exports.login = (req, res) => {
//   const { email, password } = req.body;

//   // check user exist
//   User.findByEmail(email, (err, result) => {
//     if (err) {
//       return res.status(500).json(err);
//     }

//     if (result.length === 0) {
//       return res.status(404).json({
//         message: "User not found"
//       });
//     }

//     const user = result[0];

//     // password check
//     if (user.password !== password) {
//       return res.status(401).json({
//         message: "Invalid password"
//       });
//     }

//     res.json({
//       message: "Login Successful",
//       user: user
//     });
//   });
// };

// const User = require("../models/User");
// const jwt = require("jsonwebtoken");

// // ================= REGISTER =================
// exports.register = (req, res) => {
//   User.register(req.body, (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         success: false,
//         message: "Register error",
//         error: err.message
//       });
//     }

//     res.json({
//       success: true,
//       message: "User Registered"
//     });
//   });
// };

// // ================= LOGIN =================
// exports.login = (req, res) => {
//   const { email, password } = req.body;

//   // 🔒 Validation
//   if (!email || !password) {
//     return res.status(400).json({
//       success: false,
//       message: "Email and password required"
//     });
//   }

//   User.findByEmail(email, (err, result) => {
//     if (err) {
//       return res.status(500).json({
//         success: false,
//         message: "Database error",
//         error: err.message
//       });
//     }

//     if (result.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "User not found"
//       });
//     }

//     const user = result[0];

//     // 🔐 Password check
//     if (user.password !== password) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid password"
//       });
//     }

//     // 🔥 TOKEN (id must)
//     const token = jwt.sign(
//       {
//         id: user.id,
//         email: user.email
//       },
//       "mysecretkey",
//       { expiresIn: "1h" }
//     );

//     res.json({
//       success: true,
//       message: "Login Successful",
//       token,
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email
//       }
//     });
//   });
// };

// // ================= PROFILE (ONLY TOKEN USER) =================
// exports.getProfile = (req, res) => {
//   try {
//     const userId = req.user.id; // 🔥 middleware se aaya

//     if (!userId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized (no user id)"
//       });
//     }

//     User.findById(userId, (err, result) => {
//       if (err) {
//         return res.status(500).json({
//           success: false,
//           message: "Database error",
//           error: err.message
//         });
//       }

//       if (!result || result.length === 0) {
//         return res.status(404).json({
//           success: false,
//           message: "User not found"
//         });
//       }

//       // ✅ ONLY THAT USER DATA
//       res.json({
//         success: true,
//         user: result[0]
//       });
//     });

//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Profile error",
//       error: error.message
//     });
//   }
// };


const User = require("../models/User");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================
exports.register = (req, res) => {
  User.register(req.body, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Register error",
        error: err.message
      });
    }

    res.json({
      success: true,
      message: "User Registered"
    });
  });
};

// ================= LOGIN =================
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password required"
    });
  }

  User.findByEmail(email, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Database error",
        error: err.message
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const user = result[0];

    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid password"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      "mysecretkey",
      { expiresIn: "1h" }
    );

    res.json({
      success: true,
      message: "Login Successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  });
};

// ================= PROFILE =================
exports.getProfile = (req, res) => {
  const userId = req.user.id;

  User.findById(userId, (err, result) => {
    if (err) return res.status(500).json(err);

    if (!result || result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      success: true,
      user: result[0]
    });
  });
};

// ================= UPDATE PROFILE =================
exports.updateProfile = (req, res) => {
  const userId = req.user.id;

  const { name, phone, address } = req.body;

  if (!name || !phone || !address) {
    return res.status(400).json({
      success: false,
      message: "All fields required"
    });
  }

  User.updateById(userId, { name, phone, address }, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Update error",
        error: err.message
      });
    }

    res.json({
      success: true,
      message: "Profile updated successfully"
    });
  });
};

// ================= DELETE PROFILE =================
exports.deleteProfile = (req, res) => {
  const userId = req.user.id;

  User.deleteById(userId, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Delete error",
        error: err.message
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully"
    });
  });
};