export const EVENT_CATEGORIES = ["picnic", "discussion", "drink", "sport", "other"] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export type EventRow = {
  id: string;
  created_at: string;
  created_by: string;
  title: string;
  category: EventCategory | string;
  starts_at: string;
  ends_at: string | null;
  kids_friendly: boolean;
  location_name: string | null;
  lat: number;
  lng: number;
};

