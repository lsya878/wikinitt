import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10 max-w-5xl mx-auto">
      {/* Title */}
      <h1 className="text-4xl font-bold mb-4">WikiNITT</h1>

      {/* Description */}
      <p className="text-lg text-gray-600 mb-8">
        WikiNITT is a student-driven knowledge platform that provides information
        about departments, hostels, student life, and activities at NIT Trichy.
      </p>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search articles..."
        className="w-full max-w-md border border-gray-300 p-3 rounded mb-10"
      />

      {/* Categories */}
      <h2 className="text-2xl font-semibold mb-4">Explore Categories</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Link
          href="/departments"
          className="border p-6 rounded-lg hover:shadow-md transition"
        >
          <h3 className="text-xl font-bold mb-2">Departments</h3>
          <p className="text-gray-600">
            Academic departments and programs.
          </p>
        </Link>

        <Link
          href="/hostels"
          className="border p-6 rounded-lg hover:shadow-md transition"
        >
          <h3 className="text-xl font-bold mb-2">Hostels</h3>
          <p className="text-gray-600">
            Hostel facilities and accommodation details.
          </p>
        </Link>

        <Link
          href="/student-life"
          className="border p-6 rounded-lg hover:shadow-md transition"
        >
          <h3 className="text-xl font-bold mb-2">Student Life</h3>
          <p className="text-gray-600">
            Clubs, events, and campus culture.
          </p>
        </Link>
      </div>
    </main>
  );
}
