"use client";
import { useState } from "react";
import { useStore } from "./StoreContext";

export default function GroupMembers() {
  const { members, addMember } = useStore();
  const [name, setName] = useState("");

  async function handleAdd() {
    if (!name.trim()) return;
    await addMember(name);
    setName("");
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-semibold text-black" >Group Members</h3>
        <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
          {members.length}
        </span>
      </div>

      <p className="text-gray-800 mb-4">
        Add members to get started.
      </p>

      <div className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter a name"
          className="flex-1 border rounded-lg p-3 focus:ring-2 focus:ring-indigo-300 outline-none text-black"
        />
        <button
          onClick={async () => await handleAdd()}
          className="bg-indigo-600 text-white rounded-lg px-4 py-2 shadow"
        >
          +
        </button>
      </div>

      <ul className="mt-4 space-y-2">
        {members.length === 0 ? (
          <li className="text-gray-800">No members yet.</li>
        ) : (
          members.map((m, i) => (
            <li key={i} className="border p-2 rounded text-gray-700">
              {m}
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
