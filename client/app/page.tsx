import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-6 py-16">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 max-w-3xl leading-tight">
          The <span className="text-indigo-600">Easiest Way</span> to Split Expenses
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 mt-6 max-w-2xl">
          Stop stressing over who owes what. Create groups, add expenses, and settle up with ease. 
          Perfect for trips, roommates, and any shared costs.
        </p>
        <button className="mt-10 bg-indigo-600 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-indigo-700 transition">
          Get Started for Free
        </button>
      </section>
    </main>
  );
}
