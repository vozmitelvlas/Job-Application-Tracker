export type ApplicationStatus =
    | 'Applied'
    | 'Interview'
    | 'Rejected'
    | 'Reviewed';

export interface Application {
    id: string,
    company: string,
    domain: string,
    position: string,
    status: ApplicationStatus,
    date: string,
}

export type NewApplication = Omit<Application, 'id' | 'domain'>;