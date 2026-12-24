/* The shape of the saved data (localStorage "intothyhands-data"), for autocomplete in the editor. The build ignores it.
   Every record is kept by night: a key like "2026-12-24", where a night runs from 4 AM to 4 AM. */

/** A night counted as prayed */
interface Night {
  /** when it was counted (ISO time); 9 PM of that night when a past night is marked */
  at: string;
  /** "app": finished in the prayers sheet; "mark": marked as prayed without the app */
  src: 'app' | 'mark';
  /** the Bible in use when it was finished in the app; "" when marked */
  bible: 'dr' | 'web' | '';
  /** true when a past night was filled in later, so its time isn't shown */
  set: boolean;
}

/** One look back on the day */
interface LookBack {
  /** up to three gifts */
  thanks: string[];
  /** Where did I see God today? */
  saw: string;
  /** Where did I fall short? */
  fell: string;
  updatedAt: string;
}

interface AppState {
  v: 1;
  days: Record<string, Night>;
  examen: Record<string, LookBack>;
  /** "Tomorrow I will…", under the night it was made */
  resolutions: Record<string, { text: string; at: string }>;
  /** whether the night before's resolution was kept, under the night it was answered */
  kept: Record<string, { v: 'yes' | 'no'; at: string }>;
  /** achievement id → when it was earned */
  badges: Record<string, string>;
  updatedAt: number;
}
