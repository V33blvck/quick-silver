import { useLocation } from "react-router-dom";
import { usPersistedState } from "../hooks/usePersistedState";
import { useContext, useEffect } from "react";
import { ReminderContext } from "../utils/reminderContext";
interface scheduleProps {
  date: Date;
  text: string;
}
function DisplaySchedule() {
  // const location = useLocation();
  // const selected = location.state?.selected;
  // const title = location.state?.newReminder;
  // const [scheduleList, setScheduleList] = usPersistedState<scheduleProps[]>(
  //   "scheduleList",
  //   [],
  // );
  const context = useContext(ReminderContext);
  if (!context) {
    throw new Error("ReminderProvider missing");
  }
  const { reminders } = context;

  // useEffect(() => {
  //   if (selected && title) {
  //     setScheduleList((prev) => [
  //       ...prev,
  //       {
  //         date: selected.toISOString(),
  //         text: title,
  //       },
  //     ]);
  //   }
  // }, [location.key]);

  return (
    <>
      <h3>Your Schedule</h3>
      <div className="schedule-div">
        {reminders.map((reminder) => (
          <button key={reminder.id}>
            {/* <span>{new Date(item.date).toLocaleDateString()}</span>
            <br />
            <span>{item.text}</span> */}
            <span className="schedule-date">
              {new Date(reminder.date).toLocaleDateString()}
            </span>
            <br />
            <span className="schedule-title">{reminder.title}</span>
            <br />
            {reminder.details}
          </button>
        ))}
      </div>
    </>
  );
}

export default DisplaySchedule;
