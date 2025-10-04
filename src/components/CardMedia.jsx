export default function CardMedia({ src, alt = "", fit = "contain", height = "h-36 lg:h-full", className = "" }) {
  const fitClass = fit === "cover" ? "object-cover" : "object-contain";
  return (
    <div className={`min-h-0 overflow-hidden ${height}`}>
      <img src={src} alt={alt} className={`w-full ${fitClass} ${className}`} />
    </div>
  );
}