import type { CourseItem, DepartmentGroup, EventItem, StreamKey } from '../data/collegeData';

export function filterCourses(
  courses: readonly CourseItem[],
  stream: StreamKey,
  query: string
): CourseItem[] {
  const normalized = query.trim().toLowerCase();
  return courses.filter((course) => {
    const matchesStream = stream === 'all' || course.stream === stream;
    if (!matchesStream) return false;
    if (!normalized) return true;
    const haystack = [
      course.title,
      course.level,
      course.description,
      ...course.departments,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function filterDepartmentGroups(
  groups: readonly DepartmentGroup[],
  stream: StreamKey,
  query: string
): DepartmentGroup[] {
  const normalized = query.trim().toLowerCase();
  return groups
    .filter((g) => stream === 'all' || g.stream === stream)
    .map((group) => {
      if (!normalized) return group;
      const matchesGroup =
        group.label.toLowerCase().includes(normalized) ||
        group.summary.toLowerCase().includes(normalized);
      if (matchesGroup) return group;
      const matchingDepts = group.departments.filter((d) =>
        d.toLowerCase().includes(normalized)
      );
      return { ...group, departments: matchingDepts };
    })
    .filter((group) => group.departments.length > 0);
}

export function filterEvents(
  events: readonly EventItem[],
  category: 'All' | EventItem['category']
): EventItem[] {
  if (category === 'All') return [...events];
  return events.filter((event) => event.category === category);
}

export interface InquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  message: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  program?: string;
}

export function validateInquiry(values: InquiryFormValues): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const digits = values.phone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!values.program.trim()) {
    errors.program = 'Please select a program of interest.';
  }

  return errors;
}

export function generateInquiryRef(timestampMs: number, name: string): string {
  const cleanInitials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || 'V')
    .join('');
  const suffix = String(timestampMs).slice(-5);
  return `VC-${new Date(timestampMs).getUTCFullYear()}-${cleanInitials}${suffix}`;
}
