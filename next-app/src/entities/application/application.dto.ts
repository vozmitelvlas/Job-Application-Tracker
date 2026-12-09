export type ApplicationStateDto =
    | { status: 'sent'; sent_at: string }
    | { status: 'interview'; interview_at: string; stage: number }
    | { status: 'offer'; salary: number }
    | { status: 'rejected'; reason?: string }
    | { status: 'withdrawn' }

export interface ApplicationDto {
    id: string,
    vacancy_id: string,
    status: ApplicationStateDto,
    created_at: string,
}