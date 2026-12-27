import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  color: string;
}

export default function StatCard({
  title,
  value,
  icon,
  color,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div>
        <p className="muted">{title}</p>
        <h2>{value}</h2>
      </div>

      <div
        className="stat-icon"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>
    </div>
  );
};