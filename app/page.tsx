import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-zinc-300 selection:text-zinc-900">
      {/* Navigation */}
      <header className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter">AttractionOS</div>
          <nav>
            <Link href="/login" className="text-sm font-semibold text-zinc-400 hover:text-white transition-colors">
              Member Login
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col items-center text-center">
          <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm font-medium text-zinc-300 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
            System Online
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white leading-tight">
            Look better. Feel better.<br />
            <span className="text-zinc-500">Communicate better. Date better.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed">
            The AI-powered platform designed to upgrade your presentation. Master your style, lock in your grooming, and build undeniable confidence with personalized 30-day transformation plans.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="rounded-lg bg-white px-8 py-4 text-sm font-bold text-zinc-900 hover:bg-zinc-200 transition-colors">
              Start Free Assessment
            </button>
            <button className="rounded-lg bg-zinc-900 px-8 py-4 text-sm font-bold text-white border border-zinc-800 hover:bg-zinc-800 transition-colors">
              View The Blueprint
            </button>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-white">Style & Grooming</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Raw, unfiltered feedback on your wardrobe and grooming routines tailored to your specific build and budget.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-white">Dating Profile Optimizer</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Stop guessing. Get data-driven reviews on your photos and bio to showcase your most authentic, attractive self.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-700 transition-colors">
              <h3 className="text-xl font-bold mb-3 text-white">30-Day Transformations</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Step-by-step daily roadmaps designed to stack small wins, improve communication, and forge bulletproof confidence.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}