import {z} from 'zod';
import {ApplicationSchema, ApplicationStatusSchema, CreateApplicationSchema} from "./schemas/application.schema.js";

type ForbiddenObjects = | Date | never[] | ((...args: never[]) => never);

type StrictObject<T> = T extends object ? T extends ForbiddenObjects ? T : DeepPartial<T> : T

export type DeepPartial<T> = {
    [K in keyof T]?: StrictObject<T[K]>
}

export type MyPick<T, R extends keyof T> = {
    [K in keyof T as K extends R ? K : never]: T[K]
}

export type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never

export type ApplicationDto = z.infer<typeof ApplicationSchema>;

export type CreateApplicationDto = z.infer<typeof CreateApplicationSchema>

export type ApplicationStatusDto = z.infer<typeof ApplicationStatusSchema>