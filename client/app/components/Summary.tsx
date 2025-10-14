"use client";
import { useStore } from "./StoreContext";

export default function Summary() {
  const { expenses, members } = useStore();
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const costPerPerson = members.length > 0 ? total / members.length : 0;

  return (
    <section>
      <h3 className="text-xl font-semibold mb-6 text-black">Summary</h3>

      <div className="flex justify-between items-center">
        <span className="text-gray-800">Total Expenses:</span>
        <span className="text-indigo-700 font-bold">${total.toFixed(2)}</span>
      </div>

      <div className="flex justify-between items-center mt-3">
        <span className="text-gray-800">Cost Per Person:</span>
        <span className="text-indigo-700 font-bold">
          ${costPerPerson.toFixed(2)}
        </span>
      </div>
    </section>
  );
}
