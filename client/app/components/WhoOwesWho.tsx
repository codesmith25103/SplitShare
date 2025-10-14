"use client";
import { useStore } from "./StoreContext";

export default function WhoOwesWho() {
  const { members, expenses } = useStore();

  if (members.length === 0 || expenses.length === 0) {
    return (
      <section>
        <h3 className="text-xl font-semibold mb-4">Who Owes Who?</h3>
        <p className="text-gray-800">All settled up!</p>
      </section>
    );
  }

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const perPerson = total / members.length;

  // Calculate balances
  const balances: Record<string, number> = {};
  members.forEach((m) => (balances[m] = -perPerson));
  expenses.forEach((e) => (balances[e.paidBy] += e.amount));

  const debtors = Object.entries(balances).filter(([_, v]) => v < -0.01);
  const creditors = Object.entries(balances).filter(([_, v]) => v > 0.01);

  return (
    <section>
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Who Owes Who?</h3>
      {debtors.length === 0 && creditors.length === 0 ? (
        <p className="text-gray-800">All settled up!</p>
      ) : (
        <ul className="space-y-2">
          {debtors.map(([debtor, debtValue]) => {
            let remaining = -debtValue;
            const lines: string[] = [];

            for (const [creditor, creditValue] of creditors) {
              if (remaining <= 0) break;
              const pay = Math.min(creditValue, remaining);
              if (pay > 0) {
                lines.push(`${debtor} owes ${creditor} $${pay.toFixed(2)}`);
                remaining -= pay;
              }
            }
            return lines.map((l, i) => (
              <li key={debtor + i} className="text-gray-800">
                {l}
              </li>
            ));
          })}
        </ul>
      )}
    </section>
  );
}
