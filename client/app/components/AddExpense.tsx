"use client";
import { useState } from "react";
import { useStore } from "./StoreContext";

export default function AddExpense() {
  const { members, addExpense } = useStore();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");

  async function handleAdd() {
    if (!description.trim() || !amount || !paidBy) return;
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) return;

    await addExpense({ description: description.trim(), amount: amt, paidBy });
    setDescription("");
    setAmount("");
    setPaidBy("");
  }

  return (
    <section>
      <h3 className="text-xl font-semibold mb-4 text-black">Add New Expense</h3>
      <div className="space-y-3">
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="w-full border p-3 rounded-lg text-gray-800"
        />
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount ($)"
          type="number"
          className="w-full border p-3 rounded-lg text-gray-800"
        />
        <select
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
          className="w-full border p-3 rounded-lg bg-white text-gray-800"
        >
          <option value="">Select who paid</option>
          {members.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <button
          onClick={async () => await handleAdd()}
          className="w-full bg-indigo-600 text-white rounded-lg p-3 text-gray-800"
        >
          🛒 Add Expense
        </button>
      </div>
    </section>
  );
}
