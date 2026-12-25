import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TOTAL_INTRO_DURATION,
  clamp01,
  computeTimelineWeights,
  createSeededRandom,
  getSceneAtTime,
  getSceneStartTime,
  shouldAutostart,
} from './introTimeline';

test('clamp01 bounds out-of-range and non-finite inputs', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(2.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('getSceneAtTime maps every phase cleanly across Scenes 1 through 5', () => {
  assert.equal(getSceneAtTime(0), 1);
  assert.equal(getSceneAtTime(3.99), 1);
  assert.equal(getSceneAtTime(4.0), 2);
  assert.equal(getSceneAtTime(7.5), 2);
  assert.equal(getSceneAtTime(9.8), 3);
  assert.equal(getSceneAtTime(12.2), 3);
  assert.equal(getSceneAtTime(13.4), 4);
  assert.equal(getSceneAtTime(17.9), 4);
  assert.equal(getSceneAtTime(TOTAL_INTRO_DURATION), 5);
});

test('computeTimelineWeights reconstructs image then sharpens then dissolves cleanly', () => {
  const s1 = computeTimelineWeights(1.5);
  assert.equal(s1.scene, 1);
  assert.equal(s1.reconstruct, 0);
  assert.equal(s1.photoSharpness, 0);
  assert.equal(s1.dissolve, 0);

  const s2Hold = computeTimelineWeights(8.2);
  assert.equal(s2Hold.scene, 2);
  assert.equal(s2Hold.reconstruct, 1);
  assert.ok(s2Hold.photoSharpness > 0.99);
  assert.equal(s2Hold.dissolve, 0);

  const s3Peak = computeTimelineWeights(13.2);
  assert.equal(s3Peak.scene, 3);
  assert.equal(s3Peak.photoSharpness, 0);
  assert.equal(s3Peak.dissolve, 1);

  const s4Title = computeTimelineWeights(16.0);
  assert.equal(s4Title.scene, 4);
  assert.equal(s4Title.revealTitle, 1);
  assert.equal(s4Title.exitZoom, 0);

  const s4Exit = computeTimelineWeights(18.2);
  assert.equal(s4Exit.exitZoom, 1);
});

test('seeded random generator produces deterministic sequences', () => {
  const a = createSeededRandom(1971);
  const b = createSeededRandom(1971);
  assert.equal(a(), b());
  assert.equal(a(), b());
  assert.equal(a(), b());
});

test('getSceneStartTime and shouldAutostart behave reliably', () => {
  assert.equal(getSceneStartTime(1), 0);
  assert.equal(getSceneStartTime(2), 4.0);
  assert.equal(getSceneStartTime(3), 9.8);
  assert.equal(getSceneStartTime(4), 13.4);
  assert.equal(shouldAutostart('?autostart=1'), true);
  assert.equal(shouldAutostart('?foo=bar&skipIntro=1'), true);
  assert.equal(shouldAutostart(''), false);
});
