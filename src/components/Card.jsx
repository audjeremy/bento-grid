export default function Card({ bgColor = "bg-white", tone, className = "", children }) {
  const textTone = tone ?? (bgColor.includes("500") ? "text-white" : "text-black");
  return (
    <div
      className={`${bgColor} ${textTone} ${className}
                  rounded-2xl p-6 shadow-sm border border-black/5
                  h-full min-h-0 overflow-hidden flex flex-col gap-4`}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "" }) {
  return <h3 className={`font-medium leading-tight ${className}`}>{children}</h3>;
}
export function CardText({ children, className = "" }) {
  return <p className={`leading-snug ${className}`}>{children}</p>;
}