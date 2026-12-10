import {ApplicationDto, CreateApplicationDto} from "../../../shared";

export interface IApplicationRepository {
    getAll(): Promise<ApplicationDto[]>;

    getById(id: string): Promise<ApplicationDto | undefined>;

    save(app: CreateApplicationDto): Promise<ApplicationDto>;

    remove(id: string): Promise<void>;
}