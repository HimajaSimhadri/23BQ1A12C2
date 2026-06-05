import Log from '../logging_middleware/logger';

export function calculatePriority(notification) {
  const TYPE_WEIGHT = {
    "Placement": 3,
    "Result": 2,
    "Event": 1
  };
  const typeWeight = TYPE_WEIGHT[notification.Type] || 0;
  const ts = new Date(notification.Timestamp).getTime();
  return typeWeight * 1e13 + ts;
}

export async function getTopNPriority(notifications, n, readIds) {
  await Log("frontend", "info", "utils", `Calculating top ${n} priority from ${notifications.length} notifications`);

  const unread = notifications.filter(item => !readIds.has(item.ID));

  const sorted = [...unread].sort((a, b) =>
    calculatePriority(b) - calculatePriority(a)
  );

  await Log("frontend", "debug", "utils", `Sorted ${sorted.length} unread notifications by priority`);
  return sorted.slice(0, n);
}