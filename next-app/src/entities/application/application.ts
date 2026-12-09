import type {ApplicationId, VacancyId} from "@/entities/ids.ts";

export type ApplicationStatus =
    | 'sent'
    | 'interview'
    | 'offer'
    | 'rejected'
    | 'withdrawn'

export interface Application {
    id: ApplicationId,
    vacancyId: VacancyId,
    status: ApplicationState,
    createdAt: Date,
}

export type NewApplication = Omit<Application, 'id'>;

export type ApplicationState =
    | { status: 'sent'; sentAt: Date }
    | { status: 'interview'; interviewAt: Date; stage: number }
    | { status: 'offer'; salary: number }
    | { status: 'rejected'; reason?: string }
    | { status: 'withdrawn' }

export const getStatusLabel = (state: ApplicationState) => {
    switch (state.status) {
        case "sent":
            return `Sent at ${state.sentAt.toLocaleDateString()}`;
        case "offer":
            return `${state.salary} / month`;
        case "interview":
            return `Interview process stage ${state.stage} at ${state.interviewAt.toLocaleDateString()}`;
        case 'rejected':
            return state.reason ? `${state.reason}` : '-';
        case "withdrawn":
            return 'The response has been withdrawn';
        default: {
            const exhaustiveChack: never = state;
            return exhaustiveChack;
        }
    }
};