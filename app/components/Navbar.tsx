import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
      <h1 className="text-xl font-bold">WikiNITT</h1>

      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/departments">Departments</Link>
        <Link href="/hostels">Hostels</Link>
        <Link href="/student-life">Student Life</Link>
        <Link href="/admin">Admin</Link>
      </div>
    </nav>
  );
}
