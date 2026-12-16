import {ApplicationStatusDto, ApplicationDto} from "../../../../shared/types.js";
import {mockApplications} from "../../data/mockApplications.js";
import {ApplicationInterface} from "./application.interface.js";

export class InMemoryApplicationRepository implements ApplicationInterface {
    private applications: ApplicationDto[];

    constructor() {
        this.applications = mockApplications;
    }

    async getAll() {
        return this.applications;
    }

    async getById(id: string) {
        return this.applications.find((app) => app.id === id);
    }

    async save(application: Omit<(typeof this.applications)[number], 'id' | 'created_at'>) {
        const savedApp = {
            ...application,
            id: crypto.randomUUID(),
            created_at: new Date().toLocaleDateString('ru-Ru'),
        };

        this.applications.push(savedApp);

        return savedApp;
    }

    async remove(id: string) {
        const index = this.applications.findIndex((app) => app.id === id);

        if (index !== -1) {
            mockApplications.splice(index, 1);
        }
    }

    async updateStatus(id: string, status: ApplicationStatusDto): Promise<ApplicationDto | undefined> {
        const application = await this.getById(id);

        if (!application) return undefined;

        application.status = status;

        return application;
    }
}