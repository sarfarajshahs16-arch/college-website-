import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  COURSES,
  DEPARTMENT_GROUPS,
  type StreamKey,
} from '../data/collegeData';
import { filterCourses, filterDepartmentGroups } from '../utils/collegeFilters';

const STREAM_TABS: Array<{ key: StreamKey; label: string }> = [
  { key: 'all', label: 'All Streams' },
  { key: 'science', label: 'Science' },
  { key: 'arts', label: 'Arts & Humanities' },
  { key: 'commerce', label: 'Commerce & Management' },
  { key: 'skills', label: 'Skill & Units' },
];

export function AcademicsSection() {
  const [selectedStream, setSelectedStream] = useState<StreamKey>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleCourses = useMemo(
    () => filterCourses(COURSES, selectedStream, searchQuery),
    [selectedStream, searchQuery]
  );

  const visibleGroups = useMemo(
    () => filterDepartmentGroups(DEPARTMENT_GROUPS, selectedStream, searchQuery),
    [selectedStream, searchQuery]
  );

  return (
    <section id="academics" className="py-20 sm:py-28 bg-[#050912] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8]">
              02. COURSES &amp; DEPARTMENTS
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Multi-faculty programs built for scholarly depth and employability
            </h2>
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="academic-search" className="sr-only">
              Search courses or departments
            </label>
            <Search className="w-4 h-4 text-[#9FB0C8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="academic-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search course or department..."
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#0A1222] border border-white/15 rounded-md text-white placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9FB0C8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Stream Filter Segmented Tabs */}
        <div className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2" role="tablist" aria-label="Academic stream filter">
          {STREAM_TABS.map((tab) => {
            const active = selectedStream === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedStream(tab.key)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white/[0.03] text-[#9FB0C8] hover:text-white hover:bg-white/[0.08] border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Filtered Programs Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCourses.length > 0 ? (
            visibleCourses.map((course) => (
              <article
                key={course.id}
                className="optic-panel-interactive optic-specular-top rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#9FB0C8] font-medium">
                    <span>{course.level}</span>
                    <span className="mx-2 text-white/25" aria-hidden="true">·</span>
                    <span className="tabular-nums">{course.duration}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-white">
                    {course.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9FB0C8]">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#BAE6FD]/90 leading-relaxed">
                  {course.departments.join(' · ')}
                </div>
              </article>
            ))
          ) : (
            <div className="md:col-span-2 lg:col-span-3 py-12 text-center optic-panel rounded-xl">
              <p className="text-base text-white font-medium">No matching programs found</p>
              <p className="mt-1 text-sm text-[#9FB0C8]">
                Try clearing your search or selecting another academic stream.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedStream('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-[#03060D] bg-white rounded-md hover:bg-[#BAE6FD] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Complete Department Directory */}
        {visibleGroups.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <h3 className="font-display text-2xl font-semibold text-white">
              Academic Department Directory
            </h3>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {visibleGroups.map((group) => (
                <div key={group.stream} className="pb-6 border-b border-white/10">
                  <h4 className="font-display text-lg font-medium text-white">
                    {group.label}
                  </h4>
                  <p className="mt-1 text-sm text-[#9FB0C8]">{group.summary}</p>
                  <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">
                    {group.departments.join('  ·  ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
