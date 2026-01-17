import { z } from "zod";

export const createJobSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  jobPosition: z
    .string()
    .min(1, "Job position is required")
    .max(100, "Job position is too long"),
  category: z
    .string()
    .min(1, "Category is required")
    .max(50, "Category is too long"),
});

export type CreateJobFormData = z.infer<typeof createJobSchema>;


