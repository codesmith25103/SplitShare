import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
      <div className="text-2xl font-bold text-indigo-600 flex items-center space-x-2">
        <span>📘</span>
        <span>SplitShare</span>
      </div>
       <Link
        href="/login"
        className="bg-indigo-600 text-white px-5 py-2 rounded-md font-medium hover:bg-indigo-700 transition"
      >
        Login
      </Link>
    </nav>
  );
}
