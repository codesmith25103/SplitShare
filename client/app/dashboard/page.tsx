"use client";
import Link from "next/link";
import { useState } from "react";

export default function HomePage() {
  const [groups, setGroups] = useState<string[]>([]);
  const [newGroup, setNewGroup] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const handleCreateGroup = () => {
    if (!newGroup.trim()) return;
    setGroups([...groups, newGroup.trim()]);
    setNewGroup("");
  };

  const filteredGroups = groups.filter((group) =>
    group.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="flex items-center px-8 py-4 border-b bg-white shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="bg-indigo-600 text-white font-bold px-2 py-1 rounded-md">≡</div>
          <h1 className="text-2xl font-bold text-black">SplitShare</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-black">Your Groups</h2>
          <div className="flex space-x-2">
            <input
              type="text"
              value={newGroup}
              onChange={(e) => setNewGroup(e.target.value)}
              placeholder="New group name"
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black placeholder-gray-600"
            />
            <button
              onClick={handleCreateGroup}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition"
            >
              + Create
            </button>
          </div>
        </div>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for a group..."
          className="w-full border rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black placeholder-gray-600"
        />

        {filteredGroups.length === 0 ? (
          <p className="text-black text-center">
            No groups found. Create one to get started!
          </p>
        ) : (
          <ul className="space-y-3">
            {filteredGroups.map((group, index) => (
              <li
                key={index}
                className="bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition text-black"
              >
                <Link
                  href={`/group/${encodeURIComponent(group)}`}
                  className="font-medium hover:text-indigo-600 transition"
                >
                  {group}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
