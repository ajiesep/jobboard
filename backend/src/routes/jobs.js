import { Router } from "express";
import JobController from "../controllers/jobController.js";

const jobsRouter = Router();

jobsRouter.get("/", JobController.getAllJobs);

jobsRouter.get("/categories", JobController.getCategories);

jobsRouter.get("/:id", JobController.getJobById);

jobsRouter.post("/", JobController.createJob);

export default jobsRouter;
