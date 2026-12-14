import {ApplicationId} from "@/entities/ids";
import {Application} from "@/entities";

export interface ApplicationRepository {
    getAll(): Promise<Application[]>;

    getById(id: ApplicationId): Promise<Application | undefined>;

    save(app: Application): Promise<void>;

    remove(id: ApplicationId): Promise<void>;
}