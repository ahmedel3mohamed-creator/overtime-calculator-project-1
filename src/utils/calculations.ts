import { OvertimeRecord, OvertimeType } from "../types";

export const HOURLY_DIVISOR = 210;

export const OVERTIME_MULTIPLIERS: Record<OvertimeType, number> = {
  [OvertimeType.NORMAL]: 1.0,
  [OvertimeType.DAY]: 1.35,
  [OvertimeType.NIGHT]: 1.7,
  [OvertimeType.HOLIDAY]: 2.0,
  [OvertimeType.SPECIAL_NIGHT]: 0, // Calculated separately
};

export const calculateHourlyRate = (salary: number): number => {
  return salary / HOURLY_DIVISOR;
};

export const calculateRecordAmount = (
  hourlyRate: number,
  type: OvertimeType,
  hours: number,
  specialNightDetails?: {
    dayHours: number;
    nightHours: number;
    normalHours: number;
    holidayHours: number;
  }
): number => {
  if (type === OvertimeType.SPECIAL_NIGHT && specialNightDetails) {
    const dayAmount = specialNightDetails.dayHours * hourlyRate * OVERTIME_MULTIPLIERS[OvertimeType.DAY];
    const nightAmount = specialNightDetails.nightHours * hourlyRate * OVERTIME_MULTIPLIERS[OvertimeType.NIGHT];
    const normalAmount = specialNightDetails.normalHours * hourlyRate * OVERTIME_MULTIPLIERS[OvertimeType.NORMAL];
    const holidayAmount = specialNightDetails.holidayHours * hourlyRate * OVERTIME_MULTIPLIERS[OvertimeType.HOLIDAY];
    return dayAmount + nightAmount + normalAmount + holidayAmount;
  }

  return hours * hourlyRate * OVERTIME_MULTIPLIERS[type];
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
