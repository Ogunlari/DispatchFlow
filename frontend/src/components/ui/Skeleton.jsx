export default function Skeleton({ width = "100%", height = 14, count = 1, circle = false, className = "" }) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={`skeleton ${className}`.trim()}
          style={{
            width,
            height: circle ? width : height,
            borderRadius: circle ? "999px" : undefined,
          }}
        />
      ))}
    </>
  );
}
