import {ApplicationStatus} from "@/entities";

export const isApplicationStatus = (value: unknown): value is ApplicationStatus => {
    return (
        value === 'sent' ||
        value === 'interview' ||
        value === 'offer' ||
        value === 'rejected' ||
        value === 'withdrawn'
    );
};
