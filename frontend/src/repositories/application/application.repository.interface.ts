import {ApplicationId} from "@/entities/ids";
import {Application, CreateApplication} from "@/entities";

export interface ApplicationRepository {
    getAll(): Promise<Application[]>;

    getById(id: ApplicationId): Promise<Application | undefined>;

    save(app: CreateApplication): Promise<void>;

    remove(id: ApplicationId): Promise<void>;
}