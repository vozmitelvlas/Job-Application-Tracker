import type {ApplicationId, VacancyId} from "@/entities/ids.ts";
import {formatDate} from "@/shared";
import {ApplicationDto} from "../../../../shared";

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

export type CreateApplication = Omit<Application, 'id' | 'createdAt'>;

export type ApplicationState =
    | { status: 'sent'; sentAt: Date }
    | { status: 'interview'; interviewAt: Date; stage: number }
    | { status: 'offer'; salary: number }
    | { status: 'rejected'; reason?: string }
    | { status: 'withdrawn' }

export const getStatusLabel = (state: ApplicationState) => {
    switch (state.status) {
        case "sent":
            return `Sent at ${formatDate(state.sentAt)}`;
        case "offer":
            return `${state.salary} / month`;
        case "interview":
            return `Interview process stage ${state.stage} at ${formatDate(state.interviewAt)}`;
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