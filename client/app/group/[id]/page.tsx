
import GroupMembers from "@/app/components/GroupMembers";
import AddExpense from "@/app/components/AddExpense";
import ExpenseLog from "@/app/components/ExpenseLog";
import Summary from "@/app/components/Summary";
import WhoOwesWho from "@/app/components/WhoOwesWho";
import { StoreProvider } from "@/app/components/StoreContext";

export default function HomePage() {
  return (
    <StoreProvider>
      <main className="min-h-screen bg-[#f3f6fb] p-6 md:p-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <GroupMembers />
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <AddExpense />
            </div>
          </div>

          {/* Middle column */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <ExpenseLog />
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <div className="bg-[#eef2ff] rounded-2xl p-6 shadow-sm">
              <Summary />
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <WhoOwesWho />
            </div>
          </div>
        </div>
      </main>
    </StoreProvider>
  );
}
