export const INTERVALS = [0, 1, 3, 7, 14, 30];

export function getStatus(box: number, dueAt: Date) {
  const isDue = dueAt <= new Date();

  if (box === 0) {
    return {
      label: "To learn",
      action: "Learn",
      tone: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    };
  }
  if (isDue) {
    return {
      label: "Due now",
      action: "Review",
      tone: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    };
  }
  if (box >= INTERVALS.length - 1) {
    return {
      label: "Mastered",
      action: "Revisit",
      tone: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    };
  }
  return {
    label: "Learning",
    action: "Practise",
    tone: "bg-muted text-muted-foreground",
  };
}
