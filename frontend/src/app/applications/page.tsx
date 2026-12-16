export const dynamic = 'force-dynamic';

import {ApplicationForm} from "@/app/applications/ApplicationForm/ApplicationForm";
import {ApplicationList} from "@/app/applications/ApplicationList/ApplicationList";
import {Header} from "@/app/applications/Header/Header";
import {repository} from '@/repositories';
import styles from "./page.module.css";

export default async function ApplicationsPage() {
    const applications = await repository.getAll();

    return (
        <div className={styles.mainGrid}>
            <Header/>
            <ApplicationList applications={applications}/>
            <ApplicationForm/>
        </div>
    );
}