import {InMemoryCompanyRepository} from "@/repositories";
import {CompanyId} from "@/entities/ids";
import {notFound} from "next/navigation";
import Image from 'next/image';
import {Metadata} from "next";
import styles from "./page.module.css";

const companyRepository = new InMemoryCompanyRepository();

export const revalidate = 3600; // ISR: не чаще раза в час

interface CompanyPageProps {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    const companies = await companyRepository.getAll();
    return companies.map(company => ({id: company.id}));
}

export async function generateMetadata({params}: CompanyPageProps): Promise<Metadata> {
    const {id} = await params;

    const company = await companyRepository.getById(id as CompanyId);

    if (!company) {
        return {
            title: 'Компания не найдена',
        };
    }

    return {
        title: `${company.name} — информация о компании`,
        description: `${company.name} — информация о компании. Город: ${company.city}.`,
        openGraph: {
            title: `${company.name} — информация о компании`,
            description: `Информация о компании ${company.name}.`,
            images: company.logoUrl ? [company.logoUrl] : [],
        },
    };
}

export default async function CompanyPage({params}: CompanyPageProps) {
    const {id} = await params;
    const company = await companyRepository.getById(id as CompanyId);

    if (!company) notFound();

    return (
        <div className={styles.company__content}>
            {company.logoUrl && (
                <Image
                    width={120}
                    height={120}
                    loading="eager"
                    src={company.logoUrl}
                    className={styles.company__logo}
                    alt={`Логотип компании ${company.name}`}
                />
            )}

            <h1>{company.name}</h1>
            <p>{company.city}</p>

            {company.website && (
                <a
                    target="_blank"
                    href={company.website}
                    rel="noopener noreferrer"
                    className="link"
                >
                    Официальный сайт
                </a>
            )}
        </div>
    );
};
