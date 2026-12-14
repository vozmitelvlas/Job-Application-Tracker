import {ApplicationDto, CreateApplicationDto, ApplicationStatusDto} from "../../../shared";

export interface IApplicationRepository {
    getAll(): Promise<ApplicationDto[]>;

    getById(id: string): Promise<ApplicationDto | undefined>;

    save(app: CreateApplicationDto): Promise<ApplicationDto>;

    remove(id: string): Promise<void>;

    updateStatus(id: string, status: ApplicationStatusDto): Promise<ApplicationDto | undefined>;
}