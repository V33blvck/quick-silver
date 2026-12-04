import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { usPersistedState } from "../hooks/usePersistedState";
import type { Task } from "../utils/types";
import { Tooltip } from "react-tooltip";
import ProgressBar from "../utils/progressBar";
import emptyGroups from "../assets/empty-groups.png";
import profilePic from "../assets/profile-pic.jpg";
import {
  AlarmClock,
  Home,
  HomeIcon,
  LayoutGrid,
  List,
  MoveUpRight,
  Plus,
  Settings,
  User,
} from "lucide-react";
import { ReminderContext } from "../utils/reminderContext";

interface groupProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}
interface Group {
  text: string;
  id: string;
}
interface Reminder {
  id: number;
  title: string;
  time: string;
  details: string;
  classNames: string;
  imoji: string;
}

export default function HomePage({ tasks, setTasks }: groupProps) {
  const [groupTasks, setGroupTasks] = usPersistedState<Group[]>("group", []); //<Group[]>([]);
  const [groupText, setGroupText] = useState("");
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [displayGrid, setDisplayGrid] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const defaultReminders: Reminder[] = [
    {
      id: 0,
      title: "Don't forget math homework",
      imoji: "📖",
      time: "2:30 PM",
      details: "",
      classNames: "homework",
    },
    {
      id: 1,
      title: "Buy snacks before 6 PM",
      imoji: "🍪",
      time: "5:45 PM",
      details: "",
      classNames: "snacks",
    },
    {
      id: 2,
      title: "Call mom Every Weekend",
      imoji: "💕",
      time: "8:00 PM",
      details: "",
      classNames: "call",
    },
    {
      id: 3,
      title: "Water the plants",
      imoji: "🌱",
      time: "Morning",
      details: "",
      classNames: "plants",
    },
  ];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (groupText.trim() !== "") {
      const group: Group = {
        text: groupText,
        id: crypto.randomUUID(),
      };
      setGroupTasks((g) => [...g, group]);
      setGroupText("");
      closeDialog();
    }
    if (groupText.trim() === "") {
      setErrorMessage("No Input Detected");
    }
  }

  function handleGroup(event: React.ChangeEvent<HTMLInputElement>) {
    setGroupText(event.target.value);
  }

  function openGroup(groupName: string) {
    navigate("/todo", { state: { groupName } });
  }
  function openReminder() {
    navigate("/reminder");
  }

  function deleteGroup(groupId: string, tasks: Task[]) {
    const updatedGroup = groupTasks.filter((element) => element.id !== groupId);
    setGroupTasks(updatedGroup);
    const selectedGroup = groupTasks.find((group) => group.id === groupId);
    const updatedTasks = tasks.filter(
      (tasks) => tasks.taskGroup !== selectedGroup?.text,
    );
    setTasks(updatedTasks);
  }

  function openDialog() {
    dialogRef.current?.showModal();
    setErrorMessage("");
  }
  function closeDialog() {
    dialogRef.current?.close();
    setErrorMessage("");
  }
  function handleClickDialog(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close();
    }
  }
  function groupProgress(groupName: string) {
    const groupTasks = tasks.filter((task) => {
      return task.taskGroup === groupName;
    });
    if (groupTasks.length === 0) {
      return 0;
    }
    const completedTasks = groupTasks.filter((task) => task.completed).length;
    return (completedTasks / groupTasks.length) * 100;
  }
  const context = useContext(ReminderContext);
  if (!context) {
    throw new Error("ReminderProvider missing");
  }
  const { reminders } = context;

  const today = new Date();

  const todaysReminders = reminders.filter((reminder) => {
    const reminderDate = new Date(reminder.date);

    return (
      reminderDate.getDate() === today.getDate() &&
      reminderDate.getMonth() === today.getMonth() &&
      reminderDate.getFullYear() === today.getFullYear()
    );
  });

  return (
    <div className="Group-display">
      <header className="hp-header">
        {/* <h1 className="home-header">Quick-Silver To-Do</h1> */}
        <button
          onClick={() => {
            setDisplayGrid(!displayGrid);
          }}
          className="display-btn"
        >
          {displayGrid ? (
            <span className="layout-icons">
              <LayoutGrid size={25} />
            </span>
          ) : (
            <span className="layout-icons">
              <List size={28} />
            </span>
          )}
        </button>
        <img src={profilePic} className="profile-img" />
      </header>

      <dialog
        ref={dialogRef}
        onClick={handleClickDialog}
        className="dialog-box"
      >
        <span className="popup">
          <form onSubmit={handleSubmit} className="group-input" method="dialog">
            <input
              onChange={handleGroup}
              placeholder="Enter Group Name"
              value={groupText}
              type="text"
              className="enter-group"
            />
            <button type="submit" className="add-button">
              Add
            </button>
            <button onClick={closeDialog} className="cancle-btn">
              🚫
            </button>
            <>
              {errorMessage && <p className="error-message">{errorMessage}</p>}
            </>
          </form>
        </span>
      </dialog>
      {/* {groupTasks.length === 0 ? (
        <div className="empty-state">
          <img
            src={emptyGroups}
            alt="No Task Groups Yet"
            className="empty-group-img"
          />
          <h2>A Place for everything.</h2>
          <p>
            Create a group to organise your tasks and keep your goals on track.
          </p>
          <button onClick={openDialog} className="empty-group-btn">
            + Create your first group
          </button>
        </div>
      ) : ( */}
      <>
        <h1 className="phrase">
          Let's be real...
          <br />
          you forget stuff. <br />
          We don't 😎
        </h1>
        <>
          {/* <span
            className={
              displayGrid ? "individual-grid-wrapper" : "individual-row-wrapper"
            }
          > */}
          {/* <button
              onClick={openReminder}
              className={displayGrid ? "create-group-grid" : "create-group-row"}
            >
              + Create Task Group
            </button>  */}
          {/* </span> */}
          <span className={displayGrid ? "grid-wrapper" : "row-wrapper"}>
            {defaultReminders.map((defaultRem, index) => (
              <>
                <span
                  className={
                    displayGrid
                      ? "individual-grid-wrapper"
                      : "individual-row-wrapper"
                  }
                >
                  <button
                    key={index}
                    className={defaultRem.classNames}
                    // onClick={() => {
                    //   openGroup(group.text);
                    // }}
                  >
                    {defaultRem.title}
                    {defaultRem.imoji}
                    {/* <p>{defaultRem.time}</p> */}
                    <button className="navigate">
                      <span>
                        <MoveUpRight size={14} color="#ffffff" />
                      </span>
                    </button>
                    <p>{defaultRem.time}</p>
                  </button>
                  {/* <button
                      onClick={() => deleteGroup(group.id, tasks)}
                      className="delete-button"
                      data-tooltip-id="group-tooltips"
                      data-tooltip-content="Delete group"
                    >
                      ❌
                    </button> */}
                </span>
                {/* <div className="progress-bar">
                    <ProgressBar
                      progress={groupProgress(group.text)}
                      height="12px"
                      color="#2196f3"
                      backgroundColor="#ddd"
                    />
                    <p className="progress-text">
                      {Math.floor(groupProgress(group.text))}%
                    </p>
                  </div> */}
              </>
            ))}
          </span>
          <div>
            <span className="todays-tasks">
              <h2>Today's Tasks</h2>
            </span>
            <div className="home-reminders">
              {todaysReminders.length > 0 ? (
                todaysReminders.map((reminder) => (
                  <div key={reminder.id}>
                    <h3>{reminder.title}</h3>
                  </div>
                ))
              ) : (
                <p>no events scheduled for Today!</p>
              )}
            </div>
          </div>
          <div className="home-footer-wrapper">
            <div className="home-footer">
              <button className="home-icon">
                <span>
                  <HomeIcon size={29} strokeWidth={1.4} />
                </span>
              </button>
              <button
                onClick={() => {
                  navigate("/schedule");
                }}
                className="schedule-nav"
              >
                <span>
                  <AlarmClock size={29} strokeWidth={1.4} />
                </span>
              </button>
              <button onClick={openReminder} className="open-reminder">
                <span className="plus-btn">
                  <Plus size={35} strokeWidth={1.7} />
                </span>
              </button>
              <button className="settings-icon">
                <span>
                  <Settings size={30} strokeWidth={1.4} />
                </span>
              </button>
              <button className="user-icon">
                <span>
                  <User size={30} strokeWidth={1.4} />
                </span>
              </button>
            </div>
          </div>
        </>
      </>
      {/* )} */}

      <Tooltip
        id="group-tooltips"
        place="top"
        style={{
          backgroundColor: "#333",
          color: "#fff",
          fontSize: "0.7rem",
        }}
      />
    </div>
  );
}
