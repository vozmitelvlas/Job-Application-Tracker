import {mockCompanies} from "@/data/mockCompanies";
import {Company} from "@/entities";

interface CompanyRepository {
    getAll(): Promise<Company[]>;
}

export class InMemoryCompanyRepository implements CompanyRepository {
    private readonly companies: Company[];

    constructor() {
        this.companies = [...mockCompanies];
    }

    async getAll(): Promise<Company[]> {
        return new Promise(resolve => setTimeout(() => resolve(this.companies), 300));
    }
}