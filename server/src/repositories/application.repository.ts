import {mockApplications} from "../data/mockApplications.js";
import {IApplicationRepository} from "./IApplicationRepository";

export class InMemoryApplicationRepository implements IApplicationRepository {
    async getAll() {
        return mockApplications;
    }

    async getById(id: string) {
        return mockApplications.find((app) => app.id === id);
    }

    async save(application: Omit<(typeof mockApplications)[number], 'id' | 'created_at'>) {
        const savedApp = {
            ...application,
            id: crypto.randomUUID(),
            created_at: new Date().toLocaleDateString('ru-Ru'),
        };

        mockApplications.push(savedApp);

        return savedApp;
    }

    async remove(id: string) {
        const index = mockApplications.findIndex((app) => app.id === id);

        if (index !== -1) {
            mockApplications.splice(index, 1);
        }
    }
}