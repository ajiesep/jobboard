import Link from "next/link";

export default function Home() {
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
                href="/"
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Job Board
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Cari pekerjaan yang sesuai dengan minat anda
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              href="/jobs"
              className="bg-blue-600 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-blue-700"
            >
              Browse Jobs
            </Link>
            <Link
              href="/jobs/create"
              className="bg-green-600 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-green-700"
            >
              Post a Job
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}


