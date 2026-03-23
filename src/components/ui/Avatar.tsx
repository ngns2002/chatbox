interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg";
  online?: boolean;
  color?: string;
}

const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-lg",
};

const colors = [
  "#128C7E",
  "#25D366",
  "#075E54",
  "#34B7F1",
  "#ECB22E",
  "#E01E5A",
  "#36C5F0",
  "#2EB67D",
];

function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export default function Avatar({ initials, size = "md", online, color }: AvatarProps) {
  const bgColor = color || stringToColor(initials);
  return (
    <div className="relative flex-shrink-0">
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center font-bold text-white`}
        style={{ backgroundColor: bgColor }}
      >
        {initials}
      </div>
      {online !== undefined && (
        <span
          className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2"
          style={{
            backgroundColor: online ? "#25D366" : "#6b7280",
            borderColor: "var(--bg-sidebar)",
          }}
        />
      )}
    </div>
  );
}
