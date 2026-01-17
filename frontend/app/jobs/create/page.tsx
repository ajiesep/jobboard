"use client";

import { useFormState } from "react-dom";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createJobSchema, type CreateJobFormData } from "@/lib/validations";
import { createJobAction } from "@/lib/actions";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CreateJobPage() {
  const router = useRouter();
  const [state, formAction] = useFormState(createJobAction, null);
  const [isPending, setIsPending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<CreateJobFormData>({
    resolver: zodResolver(createJobSchema),
  });

  useEffect(() => {
    if (state?.fieldErrors) {
      Object.entries(state.fieldErrors).forEach(([field, messages]) => {
        if (messages && messages.length > 0) {
          setError(field as keyof CreateJobFormData, {
            type: "server",
            message: messages[0],
          });
        }
      });
    }
  }, [state?.fieldErrors, setError]);

  useEffect(() => {
    if (state?.success) {
      console.log("Job created successfully, redirecting...");
      setIsPending(false);
      router.push("/jobs?created=true");
    } else if (state && !state.success) {
      console.log("Job creation failed:", state);
      setIsPending(false);
    }
  }, [state, router]);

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
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">
            Post a New Job
          </h1>

          {state?.error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-800">{state.error}</p>
            </div>
          )}

          <form
            action={formAction}
            onSubmit={(e) => {
              const formValues = {
                name: (e.currentTarget.elements.namedItem("name") as HTMLInputElement)?.value || "",
                jobPosition: (e.currentTarget.elements.namedItem("jobPosition") as HTMLInputElement)?.value || "",
                category: (e.currentTarget.elements.namedItem("category") as HTMLSelectElement)?.value || "",
              };
              
              const validationResult = createJobSchema.safeParse(formValues);
              
              if (!validationResult.success) {
                e.preventDefault();
                validationResult.error.errors.forEach((err) => {
                  const field = err.path[0] as keyof CreateJobFormData;
                  if (field) {
                    setError(field, {
                      type: "manual",
                      message: err.message,
                    });
                  }
                });
                return;
              }
              
              setIsPending(true);
            }}
          >
            <div className="space-y-6 text-black">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("name")}
                  type="text"
                  id="name"
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="Enter company name"
                  disabled={isPending}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="jobPosition"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Job Position <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("jobPosition")}
                  type="text"
                  id="jobPosition"
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.jobPosition ? "border-red-300" : "border-gray-300"
                  }`}
                  placeholder="e.g., Software Engineer, Product Manager"
                  disabled={isPending}
                />
                {errors.jobPosition && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.jobPosition.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  {...register("category")}
                  id="category"
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.category ? "border-red-300" : "border-gray-300"
                  }`}
                  disabled={isPending}
                >
                  <option value="">Select a category</option>
                  <option value="Technology">Technology</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Finance">Finance</option>
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end space-x-4">
                <Link
                  href="/jobs"
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? "Creating..." : "Create Job"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

