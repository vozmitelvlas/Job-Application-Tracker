import type {ApplicationId, VacancyId} from "@/entities/ids.ts";
import type {Application} from "@/entities";

export const mockApplications: Application[] = [
    {
        id: '1' as ApplicationId,
        vacancyId: '11' as VacancyId,
        status: {
            status: 'interview',
            stage: 2,
            interviewAt: new Date('2026-11-28'),
        },
        createdAt: new Date('2026-11-28'),
    },
    {
        id: '2' as ApplicationId,
        vacancyId: '12' as VacancyId,
        status: {
            status: 'offer',
            salary: 160000,
        },
        createdAt: new Date('2026-11-28'),
    },
    {
        id: '3' as ApplicationId,
        vacancyId: '13' as VacancyId,
        status: {
            status: 'rejected',
        },
        createdAt: new Date('2026-11-28'),
    },
    {
        id: '4' as ApplicationId,
        vacancyId: '14' as VacancyId,
        status: {
            status: 'sent',
            sentAt: new Date('2026-11-28')
        },
        createdAt: new Date('2026-11-28'),
    },
    {
        id: '5' as ApplicationId,
        vacancyId: '15' as VacancyId,
        status: {
            status: 'interview',
            stage: 2,
            interviewAt: new Date('2026-11-28'),
        },
        createdAt: new Date('2026-11-28'),
    },
    {
        id: '6' as ApplicationId,
        vacancyId: '16' as VacancyId,
        status: {
            status: 'withdrawn',
        },
        createdAt: new Date('2026-11-28'),
    },
];
