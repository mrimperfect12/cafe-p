export function AmbientMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F5EFE6]"
    >
      {/* Top-left warm latte radial glow */}
      <div
        className="animate-float-slow absolute -left-36 -top-32 h-[34rem] w-[34rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(217,195,176,0.72) 0%, rgba(200,162,123,0.22) 55%, transparent 78%)",
        }}
      />
      {/* Top-right champagne mist glow */}
      <div
        className="animate-float-reverse absolute -right-28 top-1/4 h-[30rem] w-[30rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(200,162,123,0.24) 0%, rgba(217,195,176,0.45) 55%, transparent 78%)",
        }}
      />
      {/* Mid-canvas soft warm beige depth */}
      <div
        className="animate-float-slow absolute left-1/3 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(217,195,176,0.55) 0%, rgba(200,162,123,0.18) 60%, transparent 80%)",
        }}
      />
      {/* Bottom-right warm linen-gold mist */}
      <div
        className="animate-float-reverse absolute -bottom-36 right-1/4 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(200,162,123,0.26) 0%, rgba(217,195,176,0.52) 58%, transparent 80%)",
        }}
      />
    </div>
  );
}
