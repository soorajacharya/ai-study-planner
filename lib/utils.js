export function daysLeft(deadline) {
  const diff = new Date(deadline) - new Date(new Date().toDateString());
  return Math.ceil(diff / 86400000);
}
