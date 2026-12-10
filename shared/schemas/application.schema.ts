import {z} from 'zod';

export const ApplicationStatusSchema = z.discriminatedUnion('status', [
    z.object({
        status: z.literal('sent'),
        sent_at: z.string().datetime(),
    }),
    z.object({
        status: z.literal('interview'),
        interview_at: z.string().datetime(),
        stage: z.number().int().positive(),
    }),
    z.object({
        status: z.literal('offer'),
        salary: z.number().positive(),
    }),
    z.object({
        status: z.literal('rejected'),
        reason: z.string().optional(),
    }),
    z.object({
        status: z.literal('withdrawn'),
    }),
]);

export const CreateApplicationSchema = z.object({
    vacancy_id: z.string(),
    status: ApplicationStatusSchema,
});

export const ApplicationSchema = CreateApplicationSchema.extend({
    id: z.string(),
    created_at: z.string().datetime(),
});


export type ApplicationDto = z.infer<typeof ApplicationSchema>;

export type CreateApplicationDto = z.infer<typeof CreateApplicationSchema>

export type ApplicationState = z.infer<typeof ApplicationStatusSchema>
