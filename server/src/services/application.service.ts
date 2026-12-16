import {ApplicationInterface} from "../repositories/application/application.interface.js";
import {ApplicationDto, ApplicationStatusDto, CreateApplicationDto} from "../../../shared/types.js";

export class ApplicationService {
    constructor(
        private readonly repository: ApplicationInterface,
    ) {
    }

    async getAll(): Promise<ApplicationDto[]> {
        return this.repository.getAll();
    }

    async getById(id: string): Promise<ApplicationDto | undefined> {
        return this.repository.getById(id);
    }

    async create(data: CreateApplicationDto): Promise<ApplicationDto> {
        return this.repository.save(data);
    }

    async remove(id: string): Promise<void> {
        return this.repository.remove(id);
    }

    async updateStatus(id: string, status: ApplicationStatusDto):
        Promise<
            | { success: true; application: ApplicationDto }
            | { success: false; reason: 'not-found' }
        > {
        const current = await this.repository.getById(id);

        if (!current) {
            return {success: false, reason: 'not-found'};
        }

        const updated = await this.repository.updateStatus(id, status);

        if (!updated) {
            return {success: false, reason: 'not-found'};
        }

        return {success: true, application: updated};
    }
}