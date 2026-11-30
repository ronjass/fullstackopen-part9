import { z } from "zod";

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

export const NewPatientSchema = z.object({
  name: z.string().trim().min(2, { message: "Required" }),
  dateOfBirth: z.iso.date(),
  ssn: z.string().trim().min(2, { message: "Required" }),
  gender: z.enum(Gender),
  occupation: z.string().trim().min(2, { message: "Required" }),
});

export type NewPatient = z.infer<typeof NewPatientSchema>;

export interface Patient extends NewPatient {
  id: string;
}

export type NoSsnPatient = Omit<Patient, "ssn">;
