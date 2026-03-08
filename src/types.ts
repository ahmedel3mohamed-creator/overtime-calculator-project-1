export enum OvertimeType {
  NORMAL = "عادي",
  DAY = "نهاري",
  NIGHT = "ليلي",
  HOLIDAY = "عطلات",
  SPECIAL_NIGHT = "السهر",
}

export interface OvertimeRecord {
  id: string;
  day: string;
  date: string;
  hours: number;
  type: OvertimeType;
  amount: number;
  specialNightDetails?: {
    dayHours: number;
    nightHours: number;
    normalHours: number;
    holidayHours: number;
  };
}

export interface AppState {
  salary: number;
  records: OvertimeRecord[];
}
