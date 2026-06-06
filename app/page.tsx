export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Social Media Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
          Detect Fake Engagement on Social Platforms
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 leading-relaxed">
          Analyze voting patterns, timing, and user behavior to expose automated upvoting, bot manipulation, and coordinated fake engagement — in real time via REST API.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get API Access — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-md w-full mb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to fight fake engagement</p>
          <div className="text-5xl font-extrabold text-white mb-1">
            $29<span className="text-2xl font-medium text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Real-time bot detection API',
              'Voting pattern analysis',
              'Authenticity scoring (0–100)',
              'Up to 100,000 API calls/mo',
              'Webhook alerts for flagged content',
              'JSON + CSV export',
              'Email support'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the bot detection work?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">Our API analyzes voting timestamps, account age, behavioral patterns, and network graphs to assign an authenticity score. Scores below 40 indicate likely bot activity.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Which platforms are supported?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">The API is platform-agnostic. Pass any voting or engagement data via REST and receive a detection result. Works with Reddit, Hacker News, custom forums, and more.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">Yes. Cancel anytime from your billing dashboard with no penalties. You retain access until the end of your current billing period.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Auto Vote Bot Detector. All rights reserved.
      </footer>
    </main>
  )
}
