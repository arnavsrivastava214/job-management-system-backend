const db = require("../config/db");
const bcrypt = require("bcryptjs"); // ✅ NOT bcrypt

// GET users
exports.getUsers = (req, res) => {
  db.query(
    "SELECT id, full_name, email, role, created_at FROM users",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

// CREATE user
exports.createUser = async (req, res) => {
  const { full_name, email, password, role } = req.body;

  if (!full_name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql =
    "INSERT INTO users (full_name, email, password, role) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [full_name, email, hashedPassword, role || "user"],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.status(409).json({ message: "Email already exists" });
        }
        return res.status(500).json(err);
      }
      res.status(201).json({
        message: "User created successfully",
        userId: result.insertId,
      });
    }
  );
};

// ✅ LOGIN user
exports.loginUser = (req, res) => {
  let { email, password } = req.body;

  email = email.trim().toLowerCase(); // ✅ FIX

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "DB error" });

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      message: "Login successful",
      status: 200,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    });
  });
};
