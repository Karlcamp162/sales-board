import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="flex flex-col items-center justify-center text-center px-4 py-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Sales Analytics Dashboard
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl">
          Explore sales data from 2022, 2023, and 2024 with interactive charts and filters.
          Built with Next.js 15, TypeScript, and Tailwind CSS using atomic design principles.
        </p>
        <Link
          href="/dashboard"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg"
        >
          Go to Dashboard
        </Link>
      </main>
    </div>
  );
}
