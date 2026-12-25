import { MapPin, Phone, Mail, Globe, ExternalLink, RotateCcw } from 'lucide-react';
import { COLLEGE_INFO } from '../data/collegeData';

interface ContactAndFooterProps {
  onReplayIntro: () => void;
}

export function ContactAndFooter({ onReplayIntro }: ContactAndFooterProps) {
  return (
    <>
      <section id="contact" className="py-20 sm:py-28 bg-[#03060D] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Contact Directory */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8]">
                  07. CONTACT &amp; LOCATION
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                  Visit Samarth Nagar Campus
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#9FB0C8]">
                  Reach the college administrative office, principal desk, or admission counselors during working hours.
                </p>
              </div>

              <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
                <div className="py-5 flex gap-4">
                  <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-medium text-[#BAE6FD]">Campus Address</h3>
                    <p className="mt-1 text-sm text-white">{COLLEGE_INFO.addressLine1}</p>
                    <p className="text-sm text-[#9FB0C8]">{COLLEGE_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="py-5 flex gap-4">
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-medium text-[#BAE6FD]">Telephone</h3>
                    <p className="mt-1 text-sm text-white tabular-nums">
                      {COLLEGE_INFO.phones.join('  ·  ')}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex gap-4">
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-medium text-[#BAE6FD]">Email</h3>
                    <div className="mt-1 flex flex-col gap-1 text-sm">
                      {COLLEGE_INFO.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="text-white hover:text-[#BAE6FD] transition-colors w-fit"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="py-5 flex gap-4">
                  <Globe className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-xs font-medium text-[#BAE6FD]">Official Website</h3>
                    <a
                      href={COLLEGE_INFO.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm text-white hover:text-[#BAE6FD] transition-colors"
                    >
                      <span>{COLLEGE_INFO.websiteDisplay}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Location Blueprint Card */}
            <div className="lg:col-span-6 optic-panel optic-specular-top rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="relative flex-1 min-h-[280px] blueprint-grid flex items-center justify-center p-8">
                <svg
                  viewBox="0 0 600 320"
                  className="absolute inset-0 w-full h-full opacity-55"
                  aria-hidden="true"
                >
                  <g stroke="rgba(56,189,248,0.28)" strokeWidth="1" fill="none">
                    <path d="M0 110 L600 140" />
                    <path d="M0 210 L600 185" />
                    <path d="M180 0 L220 320" />
                    <path d="M390 0 L360 320" />
                    <circle cx="300" cy="155" r="78" strokeDasharray="6 6" />
                    <circle cx="300" cy="155" r="36" stroke="rgba(186,230,253,0.7)" />
                    <circle cx="300" cy="155" r="6" fill="#38BDF8" />
                  </g>
                </svg>

                <div className="relative z-10 text-center">
                  <p className="font-mono text-xs tracking-[0.2em] text-[#BAE6FD]">
                    {COLLEGE_INFO.coordinates.display}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    Samarth Nagar, Kranti Chowk
                  </h3>
                  <p className="mt-1 text-sm text-[#9FB0C8]">
                    Chhatrapati Sambhajinagar (Aurangabad), Maharashtra
                  </p>
                </div>
              </div>

              <div className="p-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#9FB0C8]">
                  Near Kranti Chowk Police Station · PIN 431001
                </span>
                <a
                  href={COLLEGE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#03060D] bg-white hover:bg-[#BAE6FD] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#02050A] border-t border-white/10 py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <div>
              <div className="font-display text-lg font-semibold text-white">
                {COLLEGE_INFO.shortName}
              </div>
              <p className="mt-1 text-xs text-[#9FB0C8] max-w-md">
                {COLLEGE_INFO.fullName} · {COLLEGE_INFO.city}, {COLLEGE_INFO.state}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#9FB0C8]">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#academics" className="hover:text-white transition-colors">Academics</a>
              <a href="#campus" className="hover:text-white transition-colors">Campus</a>
              <a href="#facilities" className="hover:text-white transition-colors">Facilities</a>
              <a href="#admissions" className="hover:text-white transition-colors">Admissions</a>
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 text-[#BAE6FD] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay Intro</span>
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#64748B]">
            <p>
              © {new Date().getFullYear()} Vivekanand Arts, Sardar Dalipsingh Commerce and Science College.
            </p>
            <div className="flex items-center gap-5 text-[#9FB0C8]">
              <a
                href={COLLEGE_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Official Portal
              </a>
              <a
                href={`mailto:${COLLEGE_INFO.emails[0]}`}
                className="hover:text-white transition-colors"
              >
                Email Office
              </a>
              <a
                href={COLLEGE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Directions
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
