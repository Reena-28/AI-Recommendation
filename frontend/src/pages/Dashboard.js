import { useState } from "react";
import TaskBoard from "../components/TaskBoard";
import AISuggestions from "../components/AISuggestions";

export default function Dashboard() {
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <>
      <TaskBoard onSelectTask={setSelectedTask} />
      <AISuggestions task={selectedTask} />
    </>
  );
}
