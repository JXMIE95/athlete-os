export function formatSessionDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function recoveryColor(status: string): string {
  if (status === "green") return "text-emerald-400";
  if (status === "amber") return "text-amber-400";
  return "text-rose-400";
}

export function recoveryLabel(status: string): string {
  if (status === "green") return "Ready to train";
  if (status === "amber") return "Train with intent";
  return "Recovery priority";
}

export function missionStatusColor(status: string): string {
  if (status === "completed") return "text-emerald-400";
  if (status === "pending") return "text-sky-400";
  if (status === "deferred") return "text-amber-400";
  return "text-neutral-500";
}
