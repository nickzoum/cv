export type EmploymentDate = string;

export type Employment = {
    from: EmploymentDate;
    to?: EmploymentDate;
    employer: string;
    position: string;
    details?: Array<string>;
};