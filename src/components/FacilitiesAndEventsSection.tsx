import { useMemo, useState } from 'react';
import { EVENTS, FACILITIES, type EventItem } from '../data/collegeData';
import { filterEvents } from '../utils/collegeFilters';

const EVENT_FILTERS: Array<'All' | EventItem['category']> = [
  'All',
  'Cultural',
  'Academic',
  'Sports & Service',
];

export function FacilitiesAndEventsSection() {
  const [eventFilter, setEventFilter] = useState<'All' | EventItem['category']>('All');

  const visibleEvents = useMemo(
    () => filterEvents(EVENTS, eventFilter),
    [eventFilter]
  );

  return (
    <>
      {/* Facilities & Infrastructure Bento Section */}
      <section id="facilities" className="py-20 sm:py-28 bg-[#050912] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl pb-10">
            <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8]">
              04. FACILITIES &amp; INFRASTRUCTURE
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Purpose-built spaces for study, experimentation, and athletics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FACILITIES.map((facility) => (
              <article
                key={facility.id}
                className={`optic-panel optic-specular-top rounded-xl p-6 sm:p-8 flex flex-col justify-between ${
                  facility.span === 'wide' ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="font-mono text-xs tracking-[0.16em] text-[#38BDF8]">
                    {facility.index}. {facility.subtitle}
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-white">
                    {facility.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9FB0C8] max-w-2xl">
                    {facility.description}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#CBD5E1]">
                  {facility.highlights.map((h) => (
                    <li key={h} className="inline-flex items-center gap-2">
                      <span className="h-1 w-1 bg-[#38BDF8]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Events & Student Life Section */}
      <section id="events" className="py-20 sm:py-28 bg-[#03060D] border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8]">
                05. EVENTS &amp; ACTIVITIES
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                Student life across culture, scholarship, and service
              </h2>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Event category filter">
              {EVENT_FILTERS.map((cat) => {
                const active = eventFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setEventFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-white/[0.03] text-[#9FB0C8] hover:text-white border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {visibleEvents.map((event) => (
              <article
                key={event.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3 text-xs text-[#9FB0C8]">
                  <span className="text-[#BAE6FD] font-medium">{event.category}</span>
                  <span className="mx-2 text-white/25" aria-hidden="true">·</span>
                  <span>{event.schedule}</span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {event.title}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-[#9FB0C8]">
                    {event.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
