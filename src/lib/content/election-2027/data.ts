import raw from "./election-2027-data.json";

export type LocaleText = { en: string; hi: string };

export type ElectionState = {
  state_en: string;
  state_hi: string;
  seats: number;
  majority: number;
  term_ends: string;
  term_ends_display: LocaleText;
  expected_window: LocaleText;
  winner_2022: LocaleText;
  phases_2022: number;
  schedule_announced: boolean;
};

export type CandidateListItem = {
  state: string;
  party_en: string;
  party_hi: string;
  summary_en: string;
  summary_hi: string;
  source: string;
};

export type SchedulePhase = {
  state: string;
  phase: string;
  poll_date: string;
  seats?: string | number;
  phase_hi?: string;
  poll_date_hi?: string;
};

export type Election2027Data = {
  publish_date: string;
  updated: string;
  updated_display: LocaleText;
  schedule: {
    announced: boolean;
    status: LocaleText;
    expected_announcement: LocaleText;
    announcement_date: string | null;
    announcement_date_display: { en: string | null; hi: string | null };
    phases: SchedulePhase[];
    counting_date: string | null;
    counting_date_display: { en: string | null; hi: string | null };
    model_code_start: string | null;
    model_code_start_display: { en: string | null; hi: string | null };
    state_status: {
      not_announced: LocaleText;
      announced: LocaleText;
    };
  };
  states: ElectionState[];
  voter_rolls: {
    final_roll_date: string;
    final_roll_display: LocaleText;
    up_note: LocaleText;
  };
  candidate_lists: {
    as_of: string;
    items: CandidateListItem[];
    not_listed_note: LocaleText;
  };
  schedule_2022: {
    announced: string;
    counting: string;
    rows: {
      state_en: string;
      state_hi: string;
      phases: number;
      poll_dates_en: string;
      poll_dates_hi: string;
    }[];
  };
};

export const ELECTION_2027 = raw as Election2027Data;

export const PUBLISH_DATE = ELECTION_2027.publish_date;

function fill(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

export function announcementDateDisplay(locale: "en" | "hi") {
  const display = ELECTION_2027.schedule.announcement_date_display[locale];
  return display || ELECTION_2027.schedule.announcement_date || "";
}

export function countingDateDisplay(locale: "en" | "hi") {
  const display = ELECTION_2027.schedule.counting_date_display[locale];
  return display || ELECTION_2027.schedule.counting_date || "";
}

export function modelCodeStartDisplay(locale: "en" | "hi") {
  const display = ELECTION_2027.schedule.model_code_start_display[locale];
  return display || ELECTION_2027.schedule.model_code_start || "";
}

/** Per-state schedule status. Gujarat and Himachal Pradesh stay independent of the five early-2027 states. */
export function stateScheduleStatus(state: ElectionState, locale: "en" | "hi") {
  const templates = ELECTION_2027.schedule.state_status;
  if (state.schedule_announced) {
    return fill(templates.announced[locale], { date: announcementDateDisplay(locale) });
  }
  return fill(templates.not_announced[locale], { updated: ELECTION_2027.updated_display[locale] });
}

export function expectedAnnouncement(locale: "en" | "hi") {
  return ELECTION_2027.schedule.announced ? "" : ELECTION_2027.schedule.expected_announcement[locale];
}

export function scheduleStatusLine(locale: "en" | "hi") {
  const status = ELECTION_2027.schedule.status[locale];
  const expected = expectedAnnouncement(locale);
  return expected ? `${status} ${expected}` : status;
}

export function upCandidateLists() {
  return ELECTION_2027.candidate_lists.items.filter((item) => item.state === "Uttar Pradesh");
}

export function upSchedulePhases() {
  return ELECTION_2027.schedule.phases.filter((phase) => phase.state === "Uttar Pradesh");
}
