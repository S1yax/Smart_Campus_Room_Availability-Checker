import { describe, test, expect } from 'vitest';
import { checkAvailability } from '@/lib/availability';
import { ROOMS } from '@/lib/data';
import type { Room } from '@/lib/types';

// Regression suite for issue #2: 121-minute duration and boundary cases,
// run against the fictional ROOMS fixtures.

const NOW = 540; // 09:00

const room = (id: string): Room => {
  const found = ROOMS.find((r) => r.id === id);
  if (!found) throw new Error(`Fixture room ${id} not found`);
  return found;
};

const STUDY_ROOM_A = 'lib-101'; // bookings: Group Study 600–660, Seminar 840–930
const ENGINEERING_LAB = 'eng-205'; // blocked

describe('AC1/AC2: duration boundaries', () => {
  test('0 minutes (720–720) is unavailable', () => {
    const res = checkAvailability(room(STUDY_ROOM_A), 720, 720, NOW);
    expect(res.status).toBe('unavailable');
    expect(res.reasons).toContain('End time must be after start time.');
  });

  test('exactly 120 minutes (690–810) is available with a max-duration warning', () => {
    const res = checkAvailability(room(STUDY_ROOM_A), 690, 810, NOW);
    expect(res.status).toBe('available');
    expect(res.reasons).toEqual([]);
    expect(res.warnings).toContain('This is exactly the maximum allowed duration.');
  });

  test('121 minutes (690–811) is unavailable with a duration reason', () => {
    const res = checkAvailability(room(STUDY_ROOM_A), 690, 811, NOW);
    expect(res.status).toBe('unavailable');
    expect(res.reasons).toContain(
      'Booking duration is 121 min — the maximum allowed is 120 min.'
    );
  });
});

describe('AC4: overlap with an existing booking', () => {
  test('630–690 overlaps Group Study 600–660 and is unavailable', () => {
    const res = checkAvailability(room(STUDY_ROOM_A), 630, 690, NOW);
    expect(res.status).toBe('unavailable');
    expect(res.reasons).toContain('Overlaps an existing booking (Group Study, 600–660).');
  });

  test('570–600 touches the start of Group Study and is available', () => {
    expect(checkAvailability(room(STUDY_ROOM_A), 570, 600, NOW).status).toBe('available');
  });

  test('660–720 touches the end of Group Study and is available', () => {
    expect(checkAvailability(room(STUDY_ROOM_A), 660, 720, NOW).status).toBe('available');
  });
});

describe('AC3: blocked room', () => {
  test('Engineering Lab is unavailable even for a valid free interval', () => {
    const res = checkAvailability(room(ENGINEERING_LAB), 660, 720, NOW);
    expect(res.status).toBe('unavailable');
    expect(res.reasons).toContain('This room is currently blocked and cannot be booked.');
  });
});

describe('AC5: fixtures are never changed', () => {
  test('ROOMS is deeply equal to its snapshot after every check', () => {
    const before = structuredClone(ROOMS);
    const cases: Array<[number, number]> = [
      [720, 720],
      [690, 810],
      [690, 811],
      [630, 690],
      [570, 600],
      [660, 720],
    ];
    for (const r of ROOMS) {
      for (const [start, end] of cases) {
        checkAvailability(r, start, end, NOW);
      }
    }
    expect(ROOMS).toEqual(before);
  });
});
