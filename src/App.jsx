function App() {
  return (
    <div className="min-h-screen font-[Inter,system-ui,sans-serif] flex items-center justify-center px-6 py-16 bg-[#06060f]">

      <div className="w-full max-w-2xl rounded-2xl border backdrop-blur-xl p-10 max-sm:p-7 bg-white/[0.03] border-white/[0.06] shadow-[0_0_80px_rgba(99,102,241,0.06),0_20px_60px_rgba(0,0,0,0.4)]">

        <h3 className="text-sm font-medium tracking-wide mb-8 pb-4 border-b text-white/40 border-white/[0.05]">
          Practical 1 — <span className="text-indigo-300/60">Hello React Application</span>
        </h3>

        <h1 className="text-4xl max-sm:text-3xl font-bold tracking-tight leading-[1.1] mb-3 text-white [text-shadow:0_0_40px_rgba(99,102,241,0.3)]">
          Welcome to React
        </h1>
        <h2 className="text-lg max-sm:text-base font-normal mb-8 text-white/35">
          My First React Application
        </h2>
        <p className="text-[15px] leading-[1.8] mb-4 text-white/50">
          This is a simple React application created using JSX and functional
          components.
        </p>
        <p className="text-[15px] leading-[1.8] text-white/50">
          React makes it easy to build user interfaces.
        </p>
      </div>
    </div>
  );
}

export default App;
