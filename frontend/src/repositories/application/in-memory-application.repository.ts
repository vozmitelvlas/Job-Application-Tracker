import {Application} from "@/entities";
import {mockApplications} from "@/data";
import {ApplicationId} from "@/entities/ids";
import {ApplicationRepository} from "@/repositories/application/application.repository.interface";

export class InMemoryApplicationRepository implements ApplicationRepository {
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