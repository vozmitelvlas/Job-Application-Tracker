export * from "../../shared/mappers/application.mapper";
export * from "../../entities/application/application.dto";

import type {ApplicationId} from "@/entities/ids.ts";
import type {Application} from "@/entities";
import {mockApplications} from "../../../../server/src/data";

export interface ApplicationRepository {
    getAll(): Promise<Application[]>;

    getById(id: ApplicationId): Promise<Application | undefined>;

    save(app: Application): Promise<void>;

    remove(id: ApplicationId): Promise<void>;
}

class InMemoryApplicationRepository implements ApplicationRepository {
    private applications: Application[];

    constructor() {
        this.applications = [...mockApplications];
    }

    getAll(): Promise<Application[]> {
        return new Promise(resolve =>
            setTimeout(() => resolve([...this.applications]), 300)
        );
    }

    getById(id: ApplicationId): Promise<Application | undefined> {
        return new Promise(resolve =>
            setTimeout(() => {
                const app = this.applications.find(app => app.id === id);
                resolve(app);
            }, 300)
        );
    }

    save(newApp: Application): Promise<void> {
        return new Promise(resolve =>
            setTimeout(() => {
                const foundApp = this.applications.find(app => app.id === newApp.id);

                if (!foundApp)
                    this.applications = [...this.applications, newApp];

                resolve();
            }, 300)
        );
    }

    remove(id: ApplicationId): Promise<void> {
        return new Promise(resolve =>
            setTimeout(() => {
                this.applications = this.applications.filter(app => app.id !== id);
                resolve();
            }, 300)
        );
    }
}


export const applicationRepository = new InMemoryApplicationRepository();