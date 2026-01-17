export interface Job {
  id: string;
  name: string;
  jobPosition: string;
  category: string;
  createdAt: string;
}

export interface JobsResponse {
  jobs: Job[];
  nextCursor: string | null;
  hasMore: boolean;
}

export interface CreateJobInput {
  name: string;
  jobPosition: string;
  category: string;
}


