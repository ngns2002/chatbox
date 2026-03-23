interface StatusBadgeProps {
  status: "online" | "offline" | "away";
  showLabel?: boolean;
}

export default function StatusBadge({ status, showLabel }: StatusBadgeProps) {
  const config = {
    online: { color: "#25D366", label: "Trực tuyến" },
    offline: { color: "#6b7280", label: "Ngoại tuyến" },
    away: { color: "#f59e0b", label: "Vắng mặt" },
  };

  const { color, label } = config[status];

  return (
    <span className="flex items-center gap-1">
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
      {showLabel && (
        <span className="text-xs" style={{ color }}>
          {label}
        </span>
      )}
    </span>
  );
}
