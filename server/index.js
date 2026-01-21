const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory "constant" array (we will mutate it: update/splice)
const issues = [
  { id: 1, title: "Internet not working", description: "WiFi disconnects frequently", priority: "High", status: "Open", reportedBy: "Alice" },
  { id: 2, title: "AC not cooling", description: "Meeting room AC not functioning", priority: "Medium", status: "In Progress", reportedBy: "Bob" },
  { id: 3, title: "Laptop slow", description: "System performance very slow", priority: "Medium", status: "Open", reportedBy: "Charlie" },
  { id: 4, title: "Printer jam", description: "Paper jam in 2nd floor printer", priority: "Low", status: "Open", reportedBy: "Danish" },
  { id: 5, title: "Email not syncing", description: "Outlook not syncing emails", priority: "High", status: "In Progress", reportedBy: "Emaan" },
  { id: 6, title: "ID card access issue", description: "Card not opening main gate", priority: "High", status: "Open", reportedBy: "Fahad" },
  { id: 7, title: "Projector not working", description: "HDMI not detecting", priority: "Medium", status: "Open", reportedBy: "Gul" },
  { id: 8, title: "Broken chair", description: "Chair wheel broken", priority: "Low", status: "Open", reportedBy: "Hassan" },
  { id: 9, title: "VPN connection fail", description: "Unable to connect to VPN", priority: "High", status: "In Progress", reportedBy: "Iqra" },
  { id: 10, title: "Password reset", description: "Forgot HR portal password", priority: "Low", status: "Resolved", reportedBy: "Junaid" },
  { id: 11, title: "Mouse not working", description: "Wireless mouse not detected", priority: "Low", status: "Open", reportedBy: "Kiran" },
  { id: 12, title: "Slack notifications issue", description: "Notifications not coming", priority: "Medium", status: "Open", reportedBy: "Laiba" },
  { id: 13, title: "Water dispenser empty", description: "Need refill on 3rd floor", priority: "Low", status: "Open", reportedBy: "Muneeb" },
  { id: 14, title: "Software installation", description: "Need Figma installed", priority: "Medium", status: "In Progress", reportedBy: "Nida" },
  { id: 15, title: "Monitor flickering", description: "Screen flickers randomly", priority: "High", status: "Open", reportedBy: "Owais" },
  { id: 16, title: "Door lock issue", description: "Office door lock jammed", priority: "Medium", status: "Open", reportedBy: "Pari" },
  { id: 17, title: "HR leave query", description: "Need clarification on leave policy", priority: "Low", status: "Open", reportedBy: "Qasim" },
  { id: 18, title: "Network drive missing", description: "Shared drive not visible", priority: "High", status: "In Progress", reportedBy: "Rida" },
  { id: 19, title: "Keyboard keys stuck", description: "Some keys not responding", priority: "Low", status: "Open", reportedBy: "Saad" },
  { id: 20, title: "Meeting room lights", description: "Lights flickering", priority: "Medium", status: "Resolved", reportedBy: "Taha" }
];

const VALID_STATUS = new Set(["Open", "In Progress", "Resolved"]);
const VALID_PRIORITY = new Set(["Low", "Medium", "High"]);

// ✅ GET all issues
app.get("/api/issues", (req, res) => {
  res.json(issues);
});

// ✏️ PUT update issue (status/priority)
app.put("/api/issues/:id", (req, res) => {
  const id = Number(req.params.id);
  const issue = issues.find((i) => i.id === id);

  if (!issue) {
    return res.status(404).json({ message: "Issue not found" });
  }

  const { status, priority } = req.body;

  // Validate only if provided
  if (status !== undefined && !VALID_STATUS.has(status)) {
    return res.status(400).json({ message: "Invalid status. Use: Open, In Progress, Resolved" });
  }

  if (priority !== undefined && !VALID_PRIORITY.has(priority)) {
    return res.status(400).json({ message: "Invalid priority. Use: Low, Medium, High" });
  }

  if (status !== undefined) issue.status = status;
  if (priority !== undefined) issue.priority = priority;

  return res.json(issue);
});

// ❌ DELETE issue by id
app.delete("/api/issues/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = issues.findIndex((i) => i.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Issue not found" });
  }

  issues.splice(index, 1); // mutate in-place
  return res.json({ message: "Issue deleted successfully" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});