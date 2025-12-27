const db = require("../config/db");

/**
 * DASHBOARD STATS
 * total users, jobs, applications
 */
exports.getDashboardStats = (req, res) => {
  const stats = {};

  db.query("SELECT COUNT(*) AS totalUsers FROM users", (err, users) => {
    if (err) return res.status(500).json(err);
    stats.totalUsers = users[0].totalUsers;

    db.query("SELECT COUNT(*) AS totalJobs FROM jobs", (err, jobs) => {
      if (err) return res.status(500).json(err);
      stats.totalJobs = jobs[0].totalJobs;

      db.query(
        "SELECT COUNT(*) AS totalApplications FROM job_applications",
        (err, apps) => {
          if (err) return res.status(500).json(err);
          stats.totalApplications = apps[0].totalApplications;

          res.json(stats);
        }
      );
    });
  });
};

/**
 * GET ALL USERS (Admin view)
 */
exports.getAllUsers = (req, res) => {
  db.query(
    "SELECT id, full_name, email, role, created_at FROM users",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

/**
 * UPDATE USER ROLE
 */
exports.updateUserRole = (req, res) => {
  const { role } = req.body;

  db.query(
    "UPDATE users SET role = ? WHERE id = ?",
    [role, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (!result.affectedRows) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ message: "User role updated" });
    }
  );
};

/**
 * DELETE USER
 */
exports.deleteUser = (req, res) => {
  db.query(
    "DELETE FROM users WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (!result.affectedRows) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ message: "User deleted" });
    }
  );
};

/**
 * GET ALL JOBS (Admin panel)
 */
exports.getAllJobs = (req, res) => {
  db.query("SELECT * FROM jobs ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

/**
 * GET ALL APPLICATIONS
 */
exports.getAllApplications = (req, res) => {
  const sql = `
    SELECT 
      ja.id,
      u.full_name,
      u.email,
      j.title AS job_title,
      ja.applied_at
    FROM job_applications ja
    JOIN users u ON ja.user_id = u.id
    JOIN jobs j ON ja.job_id = j.id
    ORDER BY ja.applied_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
