import { Job, JobsResponse } from "./types";

const API_BASE = "/api/jobs";

export async function fetchJobs(params: {
  search?: string;
  category?: string;
  order?: "latest" | "az";
  cursor?: string;
  limit?: number;
}): Promise<JobsResponse> {
  const queryParams = new URLSearchParams();
  
  if (params.search) queryParams.append("search", params.search);
  if (params.category) queryParams.append("category", params.category);
  if (params.order) queryParams.append("order", params.order);
  if (params.cursor) queryParams.append("cursor", params.cursor);
  if (params.limit) queryParams.append("limit", params.limit.toString());

  const response = await fetch(`${API_BASE}?${queryParams.toString()}`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  return response.json();
}

export async function fetchJob(id: string): Promise<Job> {
  const response = await fetch(`${API_BASE}/${id}`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch job");
  }

  return response.json();
}

export async function fetchCategories(): Promise<string[]> {
  const response = await fetch(`${API_BASE}/categories`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const data = await response.json();
  return data.categories || [];
}


