import { createContext, useEffect, useState, type ReactNode } from "react";

interface Reminder {
  id: string;
  title: string;
  date: string;
  details: string;
}
interface ReminderContextType {
  reminders: Reminder[];
  addReminder: (reminder: Reminder) => void;
}

interface ReminderProviderProps {
  children: ReactNode;
}

export const ReminderContext = createContext<ReminderContextType | null>(null);
export function ReminderProvider({ children }: ReminderProviderProps) {
  const defaultReminders: Reminder[] = [
    {
      id: crypto.randomUUID(),
      title: "Don't forget math homework",
      date: "",
      details: "",
    },
    {
      id: crypto.randomUUID(),
      title: "Buy snacks befor 6 PM",
      date: "",
      details: "",
    },
    {
      id: crypto.randomUUID(),
      title: "Don't forget math homework",
      date: "",
      details: "",
    },
    {
      id: crypto.randomUUID(),
      title: "Don't forget math homework",
      date: "",
      details: "",
    },
  ];
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem("reminders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("reminders", JSON.stringify(reminders));
  }, [reminders]);

  function addReminder(reminder: Reminder) {
    setReminders((prev) => {
      if (prev.some((item) => item.title === reminder.title)) {
        return prev;
      }
      return [...prev, reminder];
    });
  }

  return (
    <ReminderContext.Provider value={{ reminders, addReminder }}>
      {children}
    </ReminderContext.Provider>
  );
}
