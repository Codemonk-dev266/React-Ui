export default function Hero() {
  return (
    <>
      {/* Hero Section */}
      <main className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-[#f8f9f8]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-gray-100 rounded-full text-xs font-medium shadow-sm mb-8 text-green-700">
          <span>✨ Create For Fast</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl leading-[1.1] mb-6">
          One tool to manage <br /> contracts and your team
        </h1>

        <p className="text-gray-500 max-w-xl text-sm md:text-base leading-relaxed mb-10">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nulla harum,
          mollitia dolores consequatur veritatis quasi. Et laboriosam
          perspiciatis ad voluptatem!
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="px-8 py-4 bg-[#0A4D3C] text-white font-semibold rounded-lg hover:bg-opacity-90 transition-all">
            Start For Free
          </button>
          <button className="px-8 py-4 bg-white border border-gray-200 font-semibold rounded-lg hover:bg-gray-50 transition-all">
            Get a Demo
          </button>
        </div>
      </main>
    </>
  );
}
