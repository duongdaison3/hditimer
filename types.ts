
export interface AudioFile {
  id: string;
  file: File;
  url: string;
}

export interface AlertSound {
  file: File;
  url: string;
}

export interface Section {
  name: string;
  duration: number; // in minutes
  hasAudio: boolean;
  audioFiles: AudioFile[];
}

export type ExamType = 'IELTS' | 'TOEIC' | 'TOEFL' | 'Cambridge' | 'Custom';

export type ExamPresets = {
  [key in ExamType]: Section[];
};

export type TimerState = 'idle' | 'running' | 'paused' | 'finished';
