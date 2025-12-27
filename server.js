require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const userController = require("./controllers/userController");
const jobController = require("./controllers/jobController");
const applicationController = require("./controllers/applicationController");
const adminController = require("./controllers/adminController");


// USER
app.get("/api/users", userController.getUsers);
app.post("/api/users", userController.createUser);
app.post("/api/login", userController.loginUser); 


// JOB
app.post("/api/jobs", jobController.createJob);
app.get("/api/jobs", jobController.getJobs);
app.get("/api/jobs/search", jobController.searchJobs);


// APPLY
app.post("/api/apply", applicationController.applyJob);


// ADMIN / DASHBOARD (normal APIs)
app.get("/api/dashboard/stats", adminController.getDashboardStats);

// ADMIN USER MANAGEMENT
app.get("/api/admin/users", adminController.getAllUsers);
app.put("/api/admin/users/:id/role", adminController.updateUserRole);
app.delete("/api/admin/users/:id", adminController.deleteUser);

// ADMIN JOBS
app.get("/api/admin/jobs", adminController.getAllJobs);

// ADMIN APPLICATIONS
app.get("/api/admin/applications", adminController.getAllApplications);

app.get("/", (req, res) => {
  res.send("🚀 Server running on 3000");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server started on port ${PORT}`);
});
