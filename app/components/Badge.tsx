type BadgeVariant = "completed" | "pending" | "approved" | "active" | "inactive";

const variantMap: Record<string, BadgeVariant> = {
  Completed: "completed",
  Pending: "pending",
  Approved: "approved",
  Active: "active",
  Inactive: "inactive",
};

export default function Badge({ status }: { status: string }) {
  const variant = variantMap[status] || "pending";
  return <span className={`badge badge-${variant}`}>{status}</span>;
}
