export interface Stat {
  value: string;
  label: string;
}

/** Headline numbers shared by the Hero stat strip and the About stat fan (all derived from the resume). */
export const stats: Stat[] = [
  { value: '5+', label: 'Years Experience' },
  { value: '3', label: 'Companies & Teams' },
  { value: '5', label: 'Featured Platforms' },
  { value: '40%', label: 'Peak Frontend Performance Gain' },
];
