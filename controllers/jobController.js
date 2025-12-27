const db = require("../config/db");

// CREATE job
exports.createJob = (req, res) => {
  const {
    title,
    description,
    location,
    job_type,
    experience_required,
    salary_range,
    created_by,
    requirements,
  } = req.body;

  const jobSql = `
    INSERT INTO jobs 
    (title, description, location, job_type, experience_required, salary_range, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    jobSql,
    [
      title,
      description,
      location,
      job_type,
      experience_required,
      salary_range,
      created_by,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      const jobId = result.insertId;

      if (requirements && requirements.length > 0) {
        const reqSql =
          "INSERT INTO job_requirements (job_id, requirement) VALUES ?";
        const values = requirements.map((r) => [jobId, r]);

        db.query(reqSql, [values]);
      }

      res.status(201).json({ message: "Job created", jobId });
    }
  );
};

// GET all jobs
exports.getJobs = (req, res) => {
  db.query("SELECT * FROM jobs", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.searchJobs = (req, res) => {
    const { keyword, experience } = req.query;
  
    let sql = `
      SELECT * FROM jobs
      WHERE 1=1
    `;
    const values = [];
  
    if (keyword) {
      sql += ` AND (title LIKE ? OR description LIKE ?)`;
      values.push(`%${keyword}%`, `%${keyword}%`);
    }
  
    if (experience) {
      sql += ` AND experience_required LIKE ?`;
      values.push(`%${experience}%`);
    }
  
    db.query(sql, values, (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    });
  };
  
