export default function Marquee() {
  return (
    <div className="border-y border-white/10 py-7 overflow-hidden bg-[#0d111d]">
      <div className="marquee-track flex whitespace-nowrap">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="flex items-center gap-8 px-4">
            {["DESIGN", "DEVELOPMENT", "INNOVATION", "DIGITAL EXPERIENCE"].map(
              (word) => (
                <span
                  key={word}
                  className="text-3xl md:text-5xl font-black tracking-tighter text-white/80"
                >
                  {word}
                  <span className="text-blue-500 mx-8">✳</span>
                </span>
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}