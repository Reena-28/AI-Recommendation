import { useEffect, useState } from "react";
import { api } from "../api";
import {
  Card,
  CardContent,

  Select,
  MenuItem,
  TextField
} from "@mui/material";

export default function TaskBoard({ onSelectTask }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get("/tasks").then(res => setTasks(res.data));
  }, []);

  const updateTask = async (id, field, value) => {
    await api.put(`/tasks/${id}`, { [field]: value });
    setTasks(tasks.map(t => (t._id === id ? { ...t, [field]: value } : t)));
  };

  return tasks.map(task => (
    <Card
      key={task._id}
      sx={{ margin: 2, cursor: "pointer" }}
      onClick={() => onSelectTask(task)}
    >
      <CardContent>
        <TextField
          value={task.title}
          onChange={e => updateTask(task._id, "title", e.target.value)}
          fullWidth
        />

        <Select
          value={task.status}
          onChange={e => updateTask(task._id, "status", e.target.value)}
          sx={{ mt: 1 }}
        >
          <MenuItem value="To Do">To Do</MenuItem>
          <MenuItem value="In Progress">In Progress</MenuItem>
          <MenuItem value="Done">Done</MenuItem>
        </Select>
      </CardContent>
    </Card>
  ));
}
