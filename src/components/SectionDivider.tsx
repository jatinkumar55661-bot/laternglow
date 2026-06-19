export default function SectionDivider() {
  return (
    <div className="relative flex items-center justify-center py-2 overflow-hidden">
      <div
        className="absolute left-0 right-0 h-[1px]"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(255,107,0,0.15) 20%, rgba(255,107,0,0.3) 50%, rgba(255,107,0,0.15) 80%, transparent)',
        }}
      />
      <div
        className="relative w-2 h-2 rounded-full z-10"
        style={{
          background: 'linear-gradient(135deg, #FF6B00, #FFD700)',
          boxShadow: '0 0 10px rgba(255,107,0,0.6)',
        }}
      />
    </div>
  );
}
