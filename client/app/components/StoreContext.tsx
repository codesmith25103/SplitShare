"use client";
import React, { createContext, useContext, useState } from "react";

type Member = string;
type Expense = { description: string; amount: number; paidBy: string };

type StoreContextType = {
  members: Member[];
  expenses: Expense[];
  addMember: (name: string) => Promise<void>;
  addExpense: (expense: Expense) => Promise<void>;
};

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [members, setMembers] = useState<Member[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  async function addMember(name: string) {
    if (!name.trim() || members.includes(name.trim())) return;
    await new Promise((r) => setTimeout(r, 150));
    setMembers((m) => [...m, name.trim()]);
  }

  async function addExpense(expense: Expense) {
    if (!expense.description || expense.amount <= 0 || !expense.paidBy) return;
    await new Promise((r) => setTimeout(r, 150));
    setExpenses((e) => [...e, expense]);
  }

  return (
    <StoreContext.Provider value={{ members, expenses, addMember, addExpense }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
