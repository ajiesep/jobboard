"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchJob } from "@/lib/api";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function JobDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const {
    data: job,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["job", id],
    queryFn: () => fetchJob(id),
    enabled: !!id,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-gray-900">
                Job Board
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/jobs"
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Job List
              </Link>
              <Link
                href="/jobs/create"
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Post Job
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="bg-white shadow rounded-lg p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
          </div>
        ) : isError ? (
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-center py-8">
              <p className="text-red-600 mb-4">Error loading job details.</p>
              <Link
                href="/jobs"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Back to Job List
              </Link>
            </div>
          </div>
        ) : !job ? (
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">Job not found.</p>
              <Link
                href="/jobs"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Back to Job List
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg p-6">
            <Link
              href="/jobs"
              className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
            >
              ← Back to Job List
            </Link>

            <div className="mt-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {job.jobPosition}
              </h1>

              <div className="space-y-4">
                <div>
                  <h2 className="text-sm font-medium text-gray-500 mb-1">
                    Company Name
                  </h2>
                  <p className="text-lg text-gray-900">{job.name}</p>
                </div>

                <div>
                  <h2 className="text-sm font-medium text-gray-500 mb-1">
                    Category
                  </h2>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    {job.category}
                  </span>
                </div>

                <div>
                  <h2 className="text-sm font-medium text-gray-500 mb-1">
                    Posted Date
                  </h2>
                  <p className="text-lg text-gray-900">
                    {new Date(job.createdAt).toLocaleDateString("id-ID", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


