import { useNavigate } from "react-router-dom";
export default function DeveloperUniverseLandingPage() {
    const navigate = useNavigate();
    return (
      <div className="min-h-screen bg-[#0B1120] text-white overflow-x-hidden">
        {/* NAVBAR */}
        <nav className="w-full border-b border-white/10 backdrop-blur-lg sticky top-0 z-50 bg-[#0B1120]/80">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-black tracking-wide bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Developer Universe
              </h1>
            </div>
  
            <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
              <a href="#features" className="hover:text-white transition-all">Features</a>
              <a href="#analytics" className="hover:text-white transition-all">Analytics</a>
              <a href="#productivity" className="hover:text-white transition-all">Productivity</a>
              <a href="#footer" className="hover:text-white transition-all">Contact</a>
            </div>
  
            <div className="flex items-center gap-4">
              <button onClick={()=>navigate('/login')} className="px-5 py-2 rounded-xl border border-white/20 hover:bg-white/10 transition-all">
                Login
              </button>
  
              <button className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/30">
                Get Started
              </button>
            </div>
          </div>
        </nav>
  
  
        {/* HERO SECTION */}
        <section className="relative py-28 px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.25),transparent_40%)]" />
  
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
  
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm text-indigo-300 mb-8">
                🚀 AI Powered Developer Productivity Platform
              </div>
  
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                Build Your
                <span className="block bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Developer Universe
                </span>
              </h1>
  
              <p className="text-gray-400 text-lg mt-8 leading-relaxed max-w-2xl">
                Track habits, manage projects, monitor productivity, write journals,
                run pomodoro sessions, and visualize your developer growth with
                powerful analytics powered by PostHog and Sentry.
              </p>
  
              <div className="flex flex-wrap items-center gap-5 mt-10">
                <button className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 transition-all text-lg font-semibold shadow-xl shadow-indigo-500/30">
                  Start Building
                </button>
  
                <button className="px-8 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition-all text-lg font-semibold">
                  Explore Features
                </button>
              </div>
  
              <div className="flex flex-wrap gap-10 mt-14 text-gray-400">
                <div>
                  <h2 className="text-4xl font-black text-white">10K+</h2>
                  <p>Developer Sessions</p>
                </div>
  
                <div>
                  <h2 className="text-4xl font-black text-white">99.9%</h2>
                  <p>Realtime Monitoring</p>
                </div>
  
                <div>
                  <h2 className="text-4xl font-black text-white">24/7</h2>
                  <p>Analytics Tracking</p>
                </div>
              </div>
            </div>
  
  
            {/* RIGHT */}
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-72 h-72 bg-indigo-500/20 blur-3xl rounded-full" />
              <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full" />
  
              <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2rem] p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-gray-400 text-sm">Today's Productivity</p>
                    <h2 className="text-3xl font-black mt-2">87%</h2>
                  </div>
  
                  <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm font-semibold">
                    +18% Growth
                  </div>
                </div>
  
                <div className="space-y-5">
                  <div className="bg-[#111827] rounded-2xl p-5 border border-white/5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">Habit Streak</h3>
                      <span className="text-indigo-400">21 Days</span>
                    </div>
  
                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                      <div className="w-[80%] h-full bg-indigo-500 rounded-full"></div>
                    </div>
                  </div>
  
                  <div className="bg-[#111827] rounded-2xl p-5 border border-white/5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">Pomodoro Sessions</h3>
                      <span className="text-cyan-400">14 Today</span>
                    </div>
  
                    <div className="grid grid-cols-7 gap-2 mt-4">
                      {Array.from({ length: 14 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-10 rounded-lg bg-cyan-500/70"
                        />
                      ))}
                    </div>
                  </div>
  
                  <div className="bg-[#111827] rounded-2xl p-5 border border-white/5">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-semibold">Analytics Events</h3>
                      <span className="text-purple-400">Realtime</span>
                    </div>
  
                    <div className="space-y-3 text-sm text-gray-300">
                      <div className="flex items-center justify-between bg-white/5 px-4 py-3 rounded-xl">
                        <span>User Logged In</span>
                        <span className="text-green-400">Success</span>
                      </div>
  
                      <div className="flex items-center justify-between bg-white/5 px-4 py-3 rounded-xl">
                        <span>Project Created</span>
                        <span className="text-indigo-400">Tracked</span>
                      </div>
  
                      <div className="flex items-center justify-between bg-white/5 px-4 py-3 rounded-xl">
                        <span>Error Monitoring</span>
                        <span className="text-red-400">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  
  
        {/* FEATURES */}
        <section id="features" className="py-28 px-6">
          <div className="max-w-7xl mx-auto">
  
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-5xl font-black">
                Everything a Developer Needs
              </h2>
  
              <p className="text-gray-400 mt-6 text-lg leading-relaxed">
                An all-in-one ecosystem designed to improve coding productivity,
                consistency, growth tracking, and developer discipline.
              </p>
            </div>
  
  
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  
              {[
                {
                  title: 'Habit Tracker',
                  desc: 'Track coding habits and maintain consistency streaks daily.',
                  icon: '🔥',
                },
                {
                  title: 'Project Management',
                  desc: 'Organize MERN, Python, AI and Full Stack projects in one place.',
                  icon: '🚀',
                },
                {
                  title: 'Pomodoro Timer',
                  desc: 'Deep work sessions with productivity analytics and focus tracking.',
                  icon: '⏳',
                },
                {
                  title: 'Developer Journal',
                  desc: 'Write daily reflections, bugs solved, and learning summaries.',
                  icon: '📘',
                },
                {
                  title: 'PostHog Analytics',
                  desc: 'Track user engagement, funnels, retention and realtime activity.',
                  icon: '📊',
                },
                {
                  title: 'Sentry Monitoring',
                  desc: 'Monitor frontend crashes and backend API failures instantly.',
                  icon: '🛡️',
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:-translate-y-2 transition-all duration-300 hover:border-indigo-500/30"
                >
                  <div className="text-5xl mb-6">
                    {feature.icon}
                  </div>
  
                  <h3 className="text-2xl font-bold mb-4">
                    {feature.title}
                  </h3>
  
                  <p className="text-gray-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
  
  
        {/* ANALYTICS SECTION */}
        <section id="analytics" className="py-28 px-6 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
  
            <div>
              <h2 className="text-5xl font-black leading-tight">
                Realtime Analytics
                <span className="block text-indigo-400 mt-3">
                  Powered by PostHog
                </span>
              </h2>
  
              <p className="text-gray-400 text-lg mt-8 leading-relaxed">
                Track user journeys, feature usage, productivity metrics, and
                application engagement with advanced event tracking and session replay.
              </p>
  
              <div className="space-y-5 mt-10">
                {[
                  'Realtime event tracking',
                  'User session replay',
                  'Feature analytics',
                  'Productivity insights',
                  'Retention analysis',
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-sm">
                      ✓
                    </div>
  
                    <p className="text-gray-300 text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </div>
  
            <div className="bg-[#111827] border border-white/10 rounded-[2rem] p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">Event Dashboard</h3>
  
                <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm">
                  Live
                </div>
              </div>
  
              <div className="space-y-5">
                {[85, 60, 92, 70].map((value, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-gray-300">
                        Event {index + 1}
                      </span>
  
                      <span className="text-indigo-400">
                        {value}%
                      </span>
                    </div>
  
                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
  
  
        {/* CTA */}
        <section className="py-32 px-6">
          <div className="max-w-5xl mx-auto text-center bg-gradient-to-r from-indigo-600/20 to-cyan-600/20 border border-white/10 rounded-[3rem] p-14 backdrop-blur-xl">
  
            <h2 className="text-5xl md:text-6xl font-black leading-tight">
              Ready to Build
              <span className="block text-indigo-400 mt-3">
                Your Developer Universe?
              </span>
            </h2>
  
            <p className="text-gray-300 text-lg mt-8 max-w-3xl mx-auto leading-relaxed">
              Start tracking productivity, managing projects, monitoring errors,
              and building developer discipline with one powerful platform.
            </p>
  
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              <button className="px-10 py-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 transition-all text-lg font-bold shadow-xl shadow-indigo-500/30">
                Get Started Free
              </button>
  
              <button className="px-10 py-5 rounded-2xl border border-white/20 hover:bg-white/10 transition-all text-lg font-bold">
                View Dashboard
              </button>
            </div>
          </div>
        </section>
  
  
        {/* FOOTER */}
        <footer id="footer" className="border-t border-white/10 py-10 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
  
            <div>
              <h2 className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Developer Universe
              </h2>
  
              <p className="text-gray-500 mt-2 text-sm">
                MERN Productivity Ecosystem
              </p>
            </div>
  
            <div className="flex items-center gap-8 text-gray-400 text-sm">
              <a href="#" className="hover:text-white transition-all">Privacy</a>
              <a href="#" className="hover:text-white transition-all">Terms</a>
              <a href="#" className="hover:text-white transition-all">Support</a>
            </div>
          </div>
        </footer>
      </div>
    );
  }
  