"use server";

import { createJobSchema, type CreateJobFormData } from "./validations";
import { CreateJobInput } from "./types";

export type ActionState = {
  success: boolean;
  error?: string;
  fieldErrors?: {
    name?: string[];
    jobPosition?: string[];
    category?: string[];
  };
};

export async function createJobAction(
  prevState: ActionState | null,
  formData: FormData
): Promise<ActionState> {
  try {
    const rawData = {
      name: formData.get("name") as string,
      jobPosition: formData.get("jobPosition") as string,
      category: formData.get("category") as string,
    };

    const validationResult = createJobSchema.safeParse(rawData);

    if (!validationResult.success) {
      const fieldErrors: ActionState["fieldErrors"] = {};
      validationResult.error.errors.forEach((err) => {
        const field = err.path[0] as keyof CreateJobFormData;
        if (field) {
          fieldErrors[field] = [err.message];
        }
      });

      return {
        success: false,
        fieldErrors,
      };
    }

    const data: CreateJobInput = validationResult.data;

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const apiUrl = `${baseUrl}/api/jobs`;
    
    console.log("Calling API:", apiUrl);
    console.log("Data:", data);
    
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    
    console.log("Response status:", response.status);

    if (!response.ok) {
      const error = await response.json();
      console.error("API error:", error);
      return {
        success: false,
        error: error.error || "Failed to create job",
      };
    }

    const result = await response.json();
    console.log("Job created successfully:", result);
    return {
      success: true,
    };
  } catch (error) {
    console.error("Error creating job:", error);
    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
    return {
      success: false,
      error: errorMessage,
    };
  }
}

