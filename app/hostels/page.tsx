 import Link from "next/link";

export default function HostelsPage() {
  return (
    <main className="p-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Hostels</h1>

      <ul className="space-y-4">
        <li>
          <Link
            href="/hostels/opal"
            className="text-blue-600 hover:underline"
          >
            Opal Hostel
          </Link>
        </li>

        <li>
          <Link
            href="/hostels/beryl"
            className="text-blue-600 hover:underline"
          >
            Beryl Hostel
          </Link>
        </li>
      </ul>
    </main>
  );
}
