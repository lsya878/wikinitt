 import Link from "next/link";

export default function StudentLifePage() {
  return (
    <main className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Student Life</h1>

      <ul className="space-y-4">
        <li>
          <Link
            href="/student-life/clubs"
            className="text-blue-600 hover:underline"
          >
            Clubs and Activities
          </Link>
        </li>
      </ul>
    </main>
  );
}
