import { Button, Card, CardContent, Typography } from "@mui/material";
import { useState } from "react";
import { api } from "../api";

export default function AISuggestions({ task }) {
  const [suggestion, setSuggestion] = useState(null);

  const getSuggestion = async () => {
    if (!task) {
      alert("Select a task first");
      return;
    }

    const res = await api.post("/ai/suggest", {
      task,
      team: [
        { name: "Ram", workload: 3 },
        { name: "Sita", workload: 1 }
      ]
    });

    setSuggestion(res.data.suggestion);
  };

  return (
    <>
      <Button variant="contained" onClick={getSuggestion}>
        GET AI SUGGESTION
      </Button>

      {suggestion && (
        <Card sx={{ mt: 2 }}>
          <CardContent>
            <Typography>👤 Assignee: {suggestion.recommendedAssignee}</Typography>
            <Typography>⚡ Priority: {suggestion.priority}</Typography>
            <Typography>📅 Deadline: {suggestion.suggestedDeadline}</Typography>
            <Typography>🤖 Reason: {suggestion.reason}</Typography>
          </CardContent>
        </Card>
      )}
    </>
  );
}
