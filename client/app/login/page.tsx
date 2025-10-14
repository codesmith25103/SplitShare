import Link from "next/link";
import Navbar from "../components/Navbar";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
        <Navbar />
      {/* Login Section */}
      <section className="flex flex-col items-center justify-center flex-1 px-6 py-16">
        {/* Icon */}
        <div className="text-5xl text-indigo-600 mb-6">🧾</div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          Sign in to your account
        </h1>
        <p className="text-gray-500 mt-2">
          Or{" "}
          <Link href="/signup" className="text-indigo-600 hover:underline">
            start your journey with us
          </Link>
        </p>

        {/* Form */}
        <form className="bg-white shadow-md rounded-xl mt-8 p-8 w-full max-w-md">
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="email">
              Email address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="username">
              Username
            </label>
            <input
              type="username"
              id="username"
              placeholder="Enter your userId"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center text-sm text-gray-600">
              <input type="checkbox" className="mr-2" /> Remember me
            </label>
            <Link
              href="#"
              className="text-sm text-indigo-600 hover:underline"
            >
              Forgot your password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md font-semibold hover:bg-indigo-700 transition flex items-center justify-center"
          >
              🔒 Sign in 
          </button>
        </form>
      </section>
    </main>
  );
}
