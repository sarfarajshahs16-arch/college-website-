import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, DEPARTMENT_GROUPS, EVENTS } from '../data/collegeData';
import {
  filterCourses,
  filterDepartmentGroups,
  filterEvents,
  generateInquiryRef,
  validateInquiry,
} from './collegeFilters';

test('filterCourses filters by stream and search query accurately', () => {
  const all = filterCourses(COURSES, 'all', '');
  assert.equal(all.length, COURSES.length);

  const science = filterCourses(COURSES, 'science', '');
  assert.ok(science.length > 0);
  assert.ok(science.every((c) => c.stream === 'science'));

  const computer = filterCourses(COURSES, 'science', 'computer');
  assert.ok(computer.some((c) => c.id === 'bsc-cs'));
  assert.ok(computer.every((c) => c.title.toLowerCase().includes('computer') || c.departments.some((d) => d.toLowerCase().includes('computer'))));

  const none = filterCourses(COURSES, 'arts', 'biotechnology');
  assert.equal(none.length, 0);
});

test('filterDepartmentGroups narrows departments inside matching streams', () => {
  const filtered = filterDepartmentGroups(DEPARTMENT_GROUPS, 'all', 'Dairy');
  assert.equal(filtered.length, 1);
  assert.deepEqual(filtered[0].departments, ['Dairy Science & Technology']);
});

test('filterEvents handles All and specific event categories', () => {
  assert.equal(filterEvents(EVENTS, 'All').length, EVENTS.length);
  const cultural = filterEvents(EVENTS, 'Cultural');
  assert.ok(cultural.length > 0);
  assert.ok(cultural.every((e) => e.category === 'Cultural'));
});

test('validateInquiry reports field-level errors and accepts valid submissions', () => {
  const emptyErrors = validateInquiry({
    fullName: ' ',
    email: 'not-an-email',
    phone: '123',
    program: '',
    message: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.program);

  const validErrors = validateInquiry({
    fullName: 'Aarav Kulkarni',
    email: 'aarav.kulkarni@example.com',
    phone: '9876543210',
    program: 'B.Sc. Computer Science & IT',
    message: 'Requesting merit cutoff details.',
  });
  assert.deepEqual(validErrors, {});
});

test('generateInquiryRef produces stable institutional reference code', () => {
  const ref = generateInquiryRef(Date.UTC(2026, 6, 15, 10, 0, 0), 'Aarav Kulkarni');
  assert.match(ref, /^VC-2026-AK\d{5}$/);
});
