export function PhoneFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(60%_50%_at_50%_40%,var(--flow-1),transparent_70%)] opacity-40 blur-2xl"
      />
      <div className="relative rounded-[2.2rem] border border-gold/30 bg-card p-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="overflow-hidden rounded-[1.7rem] border border-border">
          <img src={src} alt={alt} loading="lazy" className="block w-full" />
        </div>
      </div>
    </div>
  );
}
