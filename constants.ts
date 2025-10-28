
import type { ExamPresets } from './types';

export const EXAM_PRESETS: ExamPresets = {
  IELTS: [
    { name: 'Listening', duration: 40, hasAudio: true, audioFiles: [] },
    { name: 'Reading', duration: 60, hasAudio: false, audioFiles: [] },
    { name: 'Writing', duration: 60, hasAudio: false, audioFiles: [] },
  ],
  TOEIC: [
    { name: 'Listening', duration: 45, hasAudio: true, audioFiles: [] },
    { name: 'Reading', duration: 75, hasAudio: false, audioFiles: [] },
  ],
  TOEFL: [
    { name: 'Reading', duration: 54, hasAudio: false, audioFiles: [] },
    { name: 'Listening', duration: 41, hasAudio: true, audioFiles: [] },
    { name: 'Speaking', duration: 17, hasAudio: false, audioFiles: [] },
    { name: 'Writing', duration: 50, hasAudio: false, audioFiles: [] },
  ],
  Cambridge: [
    { name: 'Reading and Use of English', duration: 75, hasAudio: false, audioFiles: [] },
    { name: 'Writing', duration: 80, hasAudio: false, audioFiles: [] },
    { name: 'Listening', duration: 40, hasAudio: true, audioFiles: [] },
  ],
  Custom: [
    { name: 'Custom Section 1', duration: 30, hasAudio: true, audioFiles: [] },
    { name: 'Custom Section 2', duration: 60, hasAudio: false, audioFiles: [] },
  ],
};
