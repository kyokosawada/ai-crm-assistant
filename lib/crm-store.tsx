"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import type { Contact, Deal, DealStage, Activity, Insight } from "./types";
import seedContacts from "@/data/seed/contacts.json";
import seedDeals from "@/data/seed/deals.json";
import seedActivities from "@/data/seed/activities.json";
import seedInsights from "@/data/seed/insights.json";

interface CRMState {
  contacts: Contact[];
  deals: Deal[];
  activities: Activity[];
  insights: Insight[];
}

interface CRMActions {
  addContact: (contact: Contact) => void;
  updateContact: (id: string, updates: Partial<Contact>) => void;
  addDeal: (deal: Deal) => void;
  updateDeal: (id: string, updates: Partial<Deal>) => void;
  moveDeal: (id: string, stage: DealStage) => void;
  addActivity: (activity: Activity) => void;
  setInsights: (insights: Insight[]) => void;
  addContacts: (contacts: Contact[]) => void;
}

type CRMContextType = CRMState & CRMActions;

const CRMContext = createContext<CRMContextType | null>(null);

export function CRMProvider({ children }: { children: React.ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>(seedContacts as Contact[]);
  const [deals, setDeals] = useState<Deal[]>(seedDeals as Deal[]);
  const [activities, setActivities] = useState<Activity[]>(seedActivities as Activity[]);
  const [insights, setInsights] = useState<Insight[]>(seedInsights as Insight[]);

  const addContact = useCallback((contact: Contact) => {
    setContacts((prev) => [...prev, contact]);
  }, []);

  const updateContact = useCallback((id: string, updates: Partial<Contact>) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const addContacts = useCallback((newContacts: Contact[]) => {
    setContacts((prev) => [...prev, ...newContacts]);
  }, []);

  const addDeal = useCallback((deal: Deal) => {
    setDeals((prev) => [...prev, deal]);
  }, []);

  const updateDeal = useCallback((id: string, updates: Partial<Deal>) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d))
    );
  }, []);

  const moveDeal = useCallback((id: string, stage: DealStage) => {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, stage } : d))
    );
  }, []);

  const addActivity = useCallback((activity: Activity) => {
    setActivities((prev) => [...prev, activity]);
  }, []);

  const setInsightsAction = useCallback((newInsights: Insight[]) => {
    setInsights(newInsights);
  }, []);

  return (
    <CRMContext.Provider
      value={{
        contacts,
        deals,
        activities,
        insights,
        addContact,
        updateContact,
        addContacts,
        addDeal,
        updateDeal,
        moveDeal,
        addActivity,
        setInsights: setInsightsAction,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
}

export function useCRM() {
  const context = useContext(CRMContext);
  if (!context) {
    throw new Error("useCRM must be used within a CRMProvider");
  }
  return context;
}
