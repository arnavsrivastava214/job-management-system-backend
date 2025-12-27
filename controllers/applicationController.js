const db = require("../config/db");

exports.applyJob = (req, res) => {
  const { job_id, user_id, cover_letter, skills } = req.body;

  const applySql =
    "INSERT INTO job_applications (job_id, user_id, cover_letter) VALUES (?, ?, ?)";

  db.query(applySql, [job_id, user_id, cover_letter], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "Already applied" });
      }
      return res.status(500).json(err);
    }

    const applicationId = result.insertId;

    if (skills && skills.length > 0) {
      const skillSql =
        "INSERT INTO applicant_skills (application_id, skill) VALUES ?";
      const values = skills.map((s) => [applicationId, s]);

      db.query(skillSql, [values]);
    }

    res.status(201).json({ message: "Applied successfully" });
  });
};
