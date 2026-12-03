export type ApplicationStatus =
    | 'Applied'
    | 'Interview'
    | 'Rejected'
    | 'Reviewed';

export interface Application {
    id: number,
    company: string,
    domain: string,
    position: string,
    status: ApplicationStatus,
    date: string,
}