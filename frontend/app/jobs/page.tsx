"use client";

import { useState, useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchJobs } from "@/lib/api";
import { Job } from "@/lib/types";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

export default function JobsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [order, setOrder] = useState<"latest" | "az">(
    (searchParams.get("order") as "latest" | "az") || "latest"
  );

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["jobs", search, category, order],
    queryFn: ({ pageParam }) =>
      fetchJobs({
        search: search || undefined,
        category: category || undefined,
        order,
        cursor: pageParam,
        limit: 10,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (order) params.set("order", order);
    router.replace(`/jobs?${params.toString()}`, { scroll: false });
  }, [search, category, order, router]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = loadMoreRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    if (searchParams.get("created") === "true") {
      refetch();
      const newParams = new URLSearchParams(searchParams);
      newParams.delete("created");
      router.replace(`/jobs?${newParams.toString()}`, { scroll: false });
    }
  }, [searchParams, router, refetch]);

  const allJobs = data?.pages.flatMap((page) => page.jobs) || [];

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
                href="/jobs/create"
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Post Job
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Job Listings</h1>

        <div className="bg-white text-black shadow rounded-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="search"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Search
              </label>
              <input
                type="text"
                id="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, position, or category"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                <option value="Technology">Technology</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Finance">Finance</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="order"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Sort By
              </label>
              <select
                id="order"
                value={order}
                onChange={(e) => setOrder(e.target.value as "latest" | "az")}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="latest">Latest First</option>
                <option value="az">A-Z (Job Position)</option>
              </select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="bg-white shadow rounded-lg p-6">
            <div className="animate-pulse space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        ) : isError ? (
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-center py-8">
              <p className="text-red-600">Error loading jobs. Please try again.</p>
              <button
                onClick={() => refetch()}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Retry
              </button>
            </div>
          </div>
        ) : allJobs.length === 0 ? (
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-center py-8">
              <p className="text-gray-600">No jobs found.</p>
              <Link
                href="/jobs/create"
                className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Post the First Job
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {allJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}

            <div ref={loadMoreRef} className="h-10 flex justify-center items-center">
              {isFetchingNextPage && (
                <div className="text-gray-600">Loading more jobs...</div>
              )}
              {!hasNextPage && allJobs.length > 0 && (
                <div className="text-gray-600">No more jobs to load</div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <Link href={`/jobs/${job.id}`}>
      <div className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {job.jobPosition}
            </h3>
            <p className="text-gray-600 mb-2">{job.name}</p>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              {job.category}
            </span>
          </div>
          <div className="text-sm text-gray-500">
            {new Date(job.createdAt).toLocaleDateString("id-ID", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
      </div>
    </Link>
  );
}


