import {ApplicationId} from "@/entities/ids";
import {Application, CreateApplication} from "@/entities";
import {toApplication, toCreateApplicationDto} from "@/shared";
import {ApplicationRepository} from "./application.repository.interface";

export class ApiApplicationRepository implements ApplicationRepository {
    constructor(private readonly baseUrl: string) {
    }

    async getAll(): Promise<Application[]> {
        const res = await fetch(`${this.baseUrl}/api/applications`);

        const applicationsDto = await res.json();

        return applicationsDto.map(toApplication);
    }

    async getById(id: ApplicationId): Promise<Application | undefined> {
        const res = await fetch(`${this.baseUrl}/api/applications/${id}`);

        const applicationDto = await res.json();

        return toApplication(applicationDto);
    }

    async save(app: CreateApplication): Promise<void> {

        const dto = toCreateApplicationDto(app);

        await fetch(`${this.baseUrl}/api/applications`, {
            method: 'POST',
            headers: {
                "Content-Type": 'application/json'
            },
            body: JSON.stringify(dto)
        });
    }

    async remove(id: ApplicationId): Promise<void> {
        await fetch(`${this.baseUrl}/api/applications/${id}`, {
            method: 'DELETE',
        });
    }
}