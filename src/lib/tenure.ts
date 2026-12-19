// Time at a company, LinkedIn-style ("3 yrs 5 mos"), counting both the start and end month.
// Shared by the About page at build time and its small browser script, which refreshes
// "… - Present" spans so they stay current between deploys.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "Aug 2023" → months since year 0; "Present" → the current month.
function monthIndex(label: string, now: Date) {
  if (label === "Present") return now.getFullYear() * 12 + now.getMonth();
  const [mon, year] = label.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(mon);
}

export function tenure(from: string, to: string, now = new Date()) {
  const n = monthIndex(to, now) - monthIndex(from, now) + 1;
  const [y, m] = [Math.floor(n / 12), n % 12];
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}
