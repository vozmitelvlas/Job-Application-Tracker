import {ApplicationDto, ApplicationStatusDto, CreateApplicationDto} from "../../../../shared/index.js";

export interface ApplicationInterface {
    getAll(): Promise<ApplicationDto[]>;

    getById(id: string): Promise<ApplicationDto | undefined>;

    save(app: CreateApplicationDto): Promise<ApplicationDto>;

    remove(id: string): Promise<void>;

    updateStatus(id: string, status: ApplicationStatusDto): Promise<ApplicationDto | undefined>;
}