"use client";
import { useStore } from "./StoreContext";

export default function ExpenseLog() {
  const { expenses } = useStore();

  return (
    <section>
      <h3 className="text-2xl font-semibold mb-2 text-black">Expense Log</h3>
      {expenses.length === 0 ? (
        <p className="text-gray-800">No expenses yet.</p>
      ) : (
        <ul className="space-y-2 mt-3">
          {expenses.map((ex, i) => (
            <li key={i} className="border rounded p-3 flex justify-between">
              <div>
                <div className="font-medium">{ex.description}</div>
                <div className="text-sm text-gray-800">Paid by {ex.paidBy}</div>
              </div>
              <div className="font-semibold">${ex.amount.toFixed(2)}</div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
