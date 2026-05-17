export default function App() {
  return (
    <div className="bg-zinc-950 text-white min-h-screen font-sans p-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-16">
        <p className="text-zinc-500 text-xs tracking-widest uppercase mb-2">Basit Daddah</p>
        <h1 className="text-4xl font-bold mb-3">UI Component Library</h1>
        <p className="text-zinc-400 text-base">A collection of reusable components built with React and Tailwind CSS.</p>
      </div>

      <div className="max-w-5xl mx-auto space-y-20">

        {/* Buttons */}
        <section>
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-6">Buttons</p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-200 transition">Primary</button>
            <button className="border border-zinc-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:border-zinc-400 transition">Secondary</button>
            <button className="bg-zinc-800 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-700 transition">Ghost</button>
            <button className="bg-red-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-red-500 transition">Danger</button>
            <button className="bg-green-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-green-500 transition">Success</button>
            <button disabled className="bg-zinc-800 text-zinc-600 px-5 py-2.5 rounded-full text-sm font-medium cursor-not-allowed">Disabled</button>
          </div>
        </section>

        {/* Badges */}
        <section>
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-6">Badges</p>
          <div className="flex flex-wrap gap-3">
            {["React", "Tailwind", "JavaScript", "Figma", "TypeScript", "Node.js", "QA Testing"].map(b => (
              <span key={b} className="border border-zinc-700 text-zinc-300 text-xs px-3 py-1 rounded-full">{b}</span>
            ))}
            <span className="bg-green-900 text-green-400 text-xs px-3 py-1 rounded-full">Live</span>
            <span className="bg-yellow-900 text-yellow-400 text-xs px-3 py-1 rounded-full">In progress</span>
            <span className="bg-zinc-800 text-zinc-400 text-xs px-3 py-1 rounded-full">Coming soon</span>
          </div>
        </section>

        {/* Cards */}
        <section>
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-6">Cards</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Portfolio Site", desc: "Built with React and Tailwind. Designed in Figma first.", tag: "Live" },
              { title: "Component Library", desc: "Reusable UI pieces used across multiple projects.", tag: "In progress" },
              { title: "Figma to Code", desc: "Pixel-perfect translation from design to React code.", tag: "Coming soon" },
            ].map(card => (
              <div key={card.title} className="border border-zinc-800 rounded-2xl p-6 hover:border-zinc-600 transition">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-medium text-sm">{card.title}</h3>
                  <span className="text-xs text-zinc-500">{card.tag}</span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Inputs */}
        <section>
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-6">Form inputs</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-zinc-400">Full name</label>
              <input type="text" placeholder="Basit Daddah" className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-zinc-400">Email address</label>
              <input type="email" placeholder="basit@email.com" className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500" />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="text-sm text-zinc-400">Message</label>
              <textarea rows={4} placeholder="Write something..." className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-500 resize-none" />
            </div>
            <button className="bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-zinc-200 transition w-fit">Send message</button>
          </div>
        </section>

        {/* Alert banners */}
        <section>
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-6">Alerts</p>
          <div className="space-y-3 max-w-2xl">
            <div className="bg-green-900/40 border border-green-800 text-green-400 text-sm px-4 py-3 rounded-xl">Your changes have been saved successfully.</div>
            <div className="bg-yellow-900/40 border border-yellow-800 text-yellow-400 text-sm px-4 py-3 rounded-xl">Your session is about to expire. Please save your work.</div>
            <div className="bg-red-900/40 border border-red-800 text-red-400 text-sm px-4 py-3 rounded-xl">Something went wrong. Please try again.</div>
            <div className="bg-zinc-800 border border-zinc-700 text-zinc-300 text-sm px-4 py-3 rounded-xl">This feature is currently in beta.</div>
          </div>
        </section>

        {/* Avatar */}
        <section>
          <p className="text-zinc-500 text-xs tracking-widest uppercase mb-6">Avatars</p>
          <div className="flex gap-4 items-center">
            {["BD", "AJ", "MK", "TC"].map((initials, i) => (
              <div key={i} className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium ${["bg-purple-800 text-purple-200", "bg-blue-800 text-blue-200", "bg-green-800 text-green-200", "bg-pink-800 text-pink-200"][i]}`}>
                {initials}
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="border-t border-zinc-800 pt-8">
          <p className="text-zinc-600 text-sm">Built by Basit Daddah · React + Tailwind CSS</p>
        </div>

      </div>
    </div>
  )
}