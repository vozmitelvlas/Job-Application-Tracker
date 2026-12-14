'use server';
import {VacancyId} from "@/entities/ids";
import {revalidatePath} from 'next/cache';
import {ApplicationState} from "@/entities";
import {apiApplicationRepository} from "@/repositories";
import {isApplicationStatus, isValidDate} from "@/types";

export async function createApplication(formData: FormData) {
    const status = formData.get('status') as unknown;
    const createdAt = formData.get('createdAt') as unknown;

    if (!isApplicationStatus(status)) {
        throw new Error('Invalid application status');
    }

    if (!isValidDate(createdAt)) {
        throw new Error('Invalid date');
    }

    let state: ApplicationState;

    switch (status) {
        case 'sent':
            state = {
                status,
                sentAt: new Date(),
            };
            break;

        case 'interview':
            state = {
                status,
                interviewAt: new Date(),
                stage: 2,
            };
            break;

        case 'offer':
            state = {
                status,
                salary: 160000,
            };
            break;

        case 'rejected':
            state = {
                status,
                reason: ''
            };
            break;

        case 'withdrawn':
            state = {
                status,
            };
            break;
    }

    await apiApplicationRepository.save({
        status: state,
        vacancyId: '9' as VacancyId,
    });

    revalidatePath('/applications');
}


