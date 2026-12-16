import {ApplicationDto} from "../../../shared/types.js";

export const mockApplications: ApplicationDto[] = [
    {
        id: '1',
        vacancy_id: '11',
        status: {
            status: 'interview',
            stage: 999,
            interview_at: '2026-11-28T00:00:00.000Z',
        },
        created_at: '2026-11-28T00:00:00.000Z',
    },
    {
        id: '2',
        vacancy_id: '12',
        status: {
            status: 'offer',
            salary: 160000,
        },
        created_at: '2026-11-28T00:00:00.000Z',
    },
    {
        id: '3',
        vacancy_id: '13',
        status: {
            status: 'rejected',
        },
        created_at: '2026-11-28T00:00:00.000Z',
    },
    {
        id: '4',
        vacancy_id: '14',
        status: {
            status: 'sent',
            sent_at: '2026-11-28T00:00:00.000Z',
        },
        created_at: '2026-11-28T00:00:00.000Z',
    },
    {
        id: '5',
        vacancy_id: '15',
        status: {
            status: 'interview',
            stage: 2,
            interview_at: '2026-11-28T00:00:00.000Z',
        },
        created_at: '2026-11-28T00:00:00.000Z',
    },
    {
        id: '6',
        vacancy_id: '16',
        status: {
            status: 'withdrawn',
        },
        created_at: '2026-11-28T00:00:00.000Z',
    },
];
