import Link from "next/link";
export default function Header() {
  return (
    <header className="w-full border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          ITAcademy
        </Link>


        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>

          <Link href="/courses" className="hover:text-indigo-600">
            Courses
          </Link>

          <Link href="/about" className="hover:text-indigo-600">
            About
          </Link>

          <Link href="/contact" className="hover:text-indigo-600">
            Contact
          </Link>
        </nav>
        <Link
          href="/login"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700"
        >
          Login
        </Link>

      </div>
    </header>
  );
}
