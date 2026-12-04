import type {ApplicationId, VacancyId} from "@/entities/ids.ts";

export type ApplicationStatus =
    | 'Applied'
    | 'Interview'
    | 'Rejected'
    | 'Reviewed';

export interface Application {
    id: ApplicationId,
    vacancyId: VacancyId,
    status: ApplicationStatus,
    createdAt: Date,
}

export type NewApplication = Omit<Application, 'id' | 'domain'>;