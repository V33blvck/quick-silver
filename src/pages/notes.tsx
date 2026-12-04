import { AlarmClock, Check, ChevronLeft } from "lucide-react";
import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ReminderContext } from "../utils/reminderContext";

function NotePad() {
  const navigate = useNavigate();
  const location = useLocation();
  const selected = location.state?.selected;
  const title = location.state?.newReminder;
  const [toDoNote, setToDoNote] = useState("");

  const context = useContext(ReminderContext);
  if (!context) {
    throw new Error("ReminderProvider missing");
  }
  const { addReminder } = context;
  return (
    <>
      <header className="notes-header">
        <div className="notes-header-left">
          <button
            onClick={() => {
              navigate("/");
            }}
          >
            <ChevronLeft size={32} />
          </button>
        </div>
        <div className="notes-header-right">
          <button
            onClick={() =>
              addReminder({
                id: crypto.randomUUID(),
                title: title,
                date: selected,
                details: toDoNote,
              })
            }
          >
            <Check size={30} />
          </button>
          <button
            onClick={() => {
              navigate("/schedule");
            }}
          >
            <span>
              <AlarmClock size={30} />
            </span>
          </button>
        </div>
      </header>
      <h2 className="note-title">{title}</h2>
      <textarea
        placeholder="Start Typing your notes..."
        rows={10}
        cols={50}
        className="note-pad"
        onChange={(e) => setToDoNote(e.target.value)}
      />
    </>
  );
}
export default NotePad;
