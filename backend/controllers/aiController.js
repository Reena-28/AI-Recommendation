exports.getAISuggestion = async (req, res) => {
  const { task, team } = req.body;

  if (!team || team.length === 0) {
    return res.status(200).json({
      suggestion: {
        recommendedAssignee: "Unassigned",
        priority: "Low",
        suggestedDeadline: "N/A",
        reason: "No team data provided"
      }
    });
  }

  let bestAssignee = team.reduce((a, b) =>
    b.workload < a.workload ? b : a
  );

  let priority = "Low";
  const title = (task?.title || "").toLowerCase();

  if (title.includes("urgent") || title.includes("bug")) priority = "High";
  else if (title.includes("build") || title.includes("project")) priority = "Medium";

  const deadline = new Date();
  deadline.setDate(deadline.getDate() + (priority === "High" ? 2 : priority === "Medium" ? 5 : 10));

  res.status(200).json({
    suggestion: {
      recommendedAssignee: bestAssignee.name,
      priority,
      suggestedDeadline: deadline.toDateString(),
      reason: "Rule-based AI (no external API)"
    }
  });
};
