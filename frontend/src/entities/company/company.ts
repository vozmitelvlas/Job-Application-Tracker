import type {CompanyId} from "@/entities/ids.ts";

export interface Company {
    id: CompanyId,
    name: string,
    city: string,
    domain?: string,
    website?: string,
    logoUrl: string,
}