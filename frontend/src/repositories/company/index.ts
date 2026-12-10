import {mockCompanies} from "../../../../server/src/data/mockCompanies";
import type {CompanyId} from "@/entities/ids";
import {Company} from "@/entities";

interface CompanyRepository {
    getAll(): Promise<Company[]>;

    getById(id: CompanyId): Promise<Company | undefined>;
}

export class InMemoryCompanyRepository implements CompanyRepository {
    private readonly companies: Company[];

    constructor() {
        this.companies = [...mockCompanies];
    }

    getAll(): Promise<Company[]> {
        return new Promise(resolve => setTimeout(() => resolve(this.companies), 300));
    }

    getById(id: CompanyId): Promise<Company | undefined> {
        return new Promise(resolve =>
            setTimeout(() => {
                const company = this.companies.find(company => company.id === id);
                resolve(company);
            }, 300)
        );
    }
}

export const companyRepository = new InMemoryCompanyRepository();