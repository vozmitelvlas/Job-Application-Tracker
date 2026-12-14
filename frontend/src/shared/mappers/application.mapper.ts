import type {Application, ApplicationState} from "@/entities";
import type {ApplicationId, VacancyId} from "@/entities/ids.ts";
import type {ApplicationDto, ApplicationStatusDto, CreateApplicationDto} from "../../../../shared";

export const toApplication = (dto: ApplicationDto): Application => ({
    id: dto.id as ApplicationId,
    vacancyId: dto.vacancy_id as VacancyId,
    status: toApplicationStatus(dto.status),
    createdAt: new Date(dto.created_at),
});

export const toApplicationDto = (application: Application): ApplicationDto => ({
    id: application.id,
    vacancy_id: application.vacancyId,
    status: toApplicationStatusDto(application.status),
    created_at: application.createdAt.toISOString(),
});

export const toApplicationStatus = (dtoState: ApplicationStatusDto): ApplicationState => {
    switch (dtoState.status) {
        case "withdrawn":
            return {
                ...dtoState,
            };
        case "sent":
            return {
                status: dtoState.status,
                sentAt: new Date(dtoState.sent_at),
            };
        case "interview":
            return {
                status: dtoState.status,
                interviewAt: new Date(dtoState.interview_at),
                stage: dtoState.stage,
            };
        case "offer":
            return {
                ...dtoState,
            };
        case "rejected":
            return {
                ...dtoState,
            };
        default: {
            const exhaustiveCheck: never = dtoState;
            return exhaustiveCheck;
        }
    }
};

export const toApplicationStatusDto = (state: ApplicationState): ApplicationStatusDto => {
    switch (state.status) {
        case "withdrawn":
            return {
                ...state,
            };
        case "sent":
            return {
                status: state.status,
                sent_at: state.sentAt.toISOString(),
            };
        case "interview":
            return {
                status: state.status,
                interview_at: state.interviewAt.toISOString(),
                stage: state.stage,
            };
        case "offer":
            return {
                ...state,
            };
        case "rejected":
            return {
                ...state,
            };
        default: {
            const exhaustiveCheck: never = state;
            return exhaustiveCheck;
        }
    }
};

export function toCreateApplicationDto(application: Pick<Application, 'vacancyId' | 'status'>): CreateApplicationDto {
    return {
        vacancy_id: application.vacancyId,
        status: toApplicationStatusDto(application.status),
    };
}