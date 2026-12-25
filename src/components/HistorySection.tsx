import { COLLEGE_INFO, HISTORY_MILESTONES } from '../data/collegeData';

export function HistorySection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#03060D]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Institutional Narrative & Vision/Mission */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8]">
                01. HERITAGE &amp; GOVERNANCE
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Over five decades of accessible higher education in Marathwada
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#9FB0C8]">
                Founded in {COLLEGE_INFO.established} by {COLLEGE_INFO.founder} under the {COLLEGE_INFO.trust}, Vivekanand College stands in Samarth Nagar, {COLLEGE_INFO.city} ({COLLEGE_INFO.legacyCity}). From its inception, the institution has welcomed both urban learners and students arriving from rural districts across Chhatrapati Sambhajinagar, Jalna, Beed, and Buldhana.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#9FB0C8]">
                {COLLEGE_INFO.accreditation}. Led by Principal <span className="text-white font-medium">{COLLEGE_INFO.principal}</span>, our faculties unite classical humanities, commerce, and pure sciences with computing labs, vocational readiness, and competitive examination guidance.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 space-y-6">
              <div>
                <h3 className="font-display text-sm font-semibold tracking-wide text-[#BAE6FD]">
                  Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {COLLEGE_INFO.vision}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold tracking-wide text-[#BAE6FD]">
                  Mission
                </h3>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#9FB0C8]">
                  {COLLEGE_INFO.mission.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#38BDF8]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Optical Timeline Panel */}
          <div className="lg:col-span-6 optic-panel optic-specular-top rounded-xl p-6 sm:p-10 flex flex-col justify-between">
            <div className="pb-6 border-b border-white/10">
              <h3 className="font-display text-xl font-semibold text-white">
                Institutional Milestones
              </h3>
              <p className="mt-1 text-sm text-[#9FB0C8]">
                Key chapters shaping our multi-faculty academic community.
              </p>
            </div>

            <ol className="divide-y divide-white/10">
              {HISTORY_MILESTONES.map((milestone) => (
                <li key={milestone.year} className="py-6 first:pt-7 last:pb-0">
                  <div className="font-mono text-xs tracking-[0.14em] text-[#38BDF8] tabular-nums">
                    {milestone.year}
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-medium text-white">
                    {milestone.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9FB0C8]">
                    {milestone.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
