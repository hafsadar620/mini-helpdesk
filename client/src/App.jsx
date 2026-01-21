import { useEffect, useMemo, useState } from "react";
import { fetchIssues } from "./api";
import IssueCard from "./components/IssueCard";
import "./styles.css";

const STATUS_FILTERS = ["All", "Open", "In Progress", "Resolved"];
const SORT_OPTIONS = ["None", "Priority: High → Low", "Priority: Low → High"];

const priorityWeight = { High: 3, Medium: 2, Low: 1 };

export default function App() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  // Bonus
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("None");

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setPageError("");
      try {
        const data = await fetchIssues();
        if (mounted) setIssues(data);
      } catch (e) {
        if (mounted) setPageError(e.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

  const openCount = useMemo(
    () => issues.filter((i) => i.status === "Open").length,
    [issues]
  );

  const visibleIssues = useMemo(() => {
    let list = [...issues];

    if (statusFilter !== "All") {
      list = list.filter((i) => i.status === statusFilter);
    }

    if (sortBy === "Priority: High → Low") {
      list.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);
    } else if (sortBy === "Priority: Low → High") {
      list.sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]);
    }

    return list;
  }, [issues, statusFilter, sortBy]);

  function handleUpdated(updatedIssue) {
    setIssues((prev) => prev.map((i) => (i.id === updatedIssue.id ? updatedIssue : i)));
  }

  function handleDeleted(id) {
    setIssues((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="container">
      <header className="topbar">
        <h1>Mini Helpdesk</h1>
        <div className="count">Open Issues: {openCount}</div>
      </header>

      <div className="toolbar">
        <div className="tool">
          <span>Filter by Status:</span>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            {STATUS_FILTERS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="tool">
          <span>Sort:</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            {SORT_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loader-wrap">
          <div className="loader" />
          <div>Loading issues...</div>
        </div>
      ) : pageError ? (
        <div className="error big">Error: {pageError}</div>
      ) : visibleIssues.length === 0 ? (
        <div className="empty">No issues present.</div>
      ) : (
        <div className="grid">
          {visibleIssues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} onUpdated={handleUpdated} onDeleted={handleDeleted} />
          ))}
        </div>
      )}
    </div>
  );
}