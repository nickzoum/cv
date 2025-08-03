export type EmploymentDate = string;

export type Employment = {
  from: EmploymentDate;
  to?: EmploymentDate;
  employer: string;
  position: string;
  details?: Array<string>;
};

export type YearName = string;

export type Education = {
  from: EmploymentDate;
  to?: EmploymentDate;
  degree: string;
  university: string;
  years?: Array<[YearName, Array<string>]>;
};

export type Reference = {
  name: string;
  position?: string;
  organization?: string;
  telephone: string;
  email: string;
};
