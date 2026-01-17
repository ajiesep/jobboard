import Job from "../models/Job.js";

class JobController {
  static async getAllJobs(req, res) {
    try {
      const {
        search,
        category,
        order = "latest",
        cursor,
        limit = "10",
      } = req.query;

      const limitNum = parseInt(limit, 10);
      const validLimit = isNaN(limitNum) || limitNum < 1 ? 10 : limitNum;

      const result = await Job.findAll({
        search: search,
        category: category,
        order: order,
        cursor: cursor,
        limit: validLimit,
      });

      res.json(result);
    } catch (error) {
      console.error("Error in getAllJobs controller:", error);
      console.error("Error details:", error.message);
      res.status(500).json({ 
        error: "Internal server error",
        message: error.message,
        details: process.env.NODE_ENV === "development" ? error.stack : undefined
      });
    }
  }

  static async getJobById(req, res) {
    try {
      const { id } = req.params;
      const job = await Job.findById(id);

      if (!job) {
        return res.status(404).json({ error: "Job not found" });
      }

      res.json(job);
    } catch (error) {
      console.error("Error in getJobById controller:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  static async createJob(req, res) {
    try {
      const { name, jobPosition, category } = req.body;

      if (!name || !jobPosition || !category) {
        return res.status(400).json({
          error: "Missing required fields: name, jobPosition, category",
        });
      }

      if (
        typeof name !== "string" ||
        typeof jobPosition !== "string" ||
        typeof category !== "string"
      ) {
        return res.status(400).json({
          error: "All fields must be strings",
        });
      }

      const jobData = {
        name: name.trim(),
        jobPosition: jobPosition.trim(),
        category: category.trim(),
      };

      if (jobData.name.length === 0 || jobData.jobPosition.length === 0 || jobData.category.length === 0) {
        return res.status(400).json({
          error: "Fields cannot be empty after trimming",
        });
      }

      const newJob = await Job.create(jobData);
      res.status(201).json(newJob);
    } catch (error) {
      console.error("Error in createJob controller:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  static async getCategories(req, res) {
    try {
      const categories = await Job.getCategories();
      res.json({ categories });
    } catch (error) {
      console.error("Error in getCategories controller:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
}

export default JobController;


