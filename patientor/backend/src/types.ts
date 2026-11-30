export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

export const Gender = {
  male: "male",
  female: "female",
  other: "other",
} as const;

export type Gender = (typeof Gender)[keyof typeof Gender];

export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: string;
  occupation: string;
}

export type NoSsnPatient = Omit<Patient, "ssn">;

export type NewPatient = Omit<Patient, "id">;
