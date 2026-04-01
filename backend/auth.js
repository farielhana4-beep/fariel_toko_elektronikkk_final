import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { pool } from "./db.js";

// LOGIN
export const login = async (req, res) => {
  const { username, password } = req.body;

  const userResult = await pool.query(
    "SELECT * FROM users WHERE username=$1 LIMIT 1",
    [username]
  );

  if (userResult.rows.length === 0) {
    return res.status(401).json({ message: "Username tidak ditemukan" });
  }

  const user = userResult.rows[0];

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Password salah" });
  }

  // bikin access token
  const accessToken = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: "30s" }
  );

  // bikin refresh token
  const refreshToken = jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  // simpan refresh token ke DB
  await pool.query(
    `INSERT INTO refresh_tokens (user_id, token, is_valid, created_at, expired_at)
     VALUES ($1, $2, true, NOW(), NOW() + INTERVAL '7 days')`,
    [user.id, refreshToken]
  );

  return res.json({
    accessToken,
    refreshToken,
  });
};