 import Link from "next/link";

export default function DepartmentsPage() {
  return (
    <main className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Departments</h1>

      <ul className="space-y-4">
        <li>
          <Link
            href="/departments/cse"
            className="text-blue-600 hover:underline"
          >
            Computer Science and Engineering
          </Link>
        </li>

        <li>
          <Link
            href="/departments/eee"
            className="text-blue-600 hover:underline"
          >
            Electrical and Electronics Engineering
          </Link>
        </li>
      </ul>
    </main>
  );
}
