import {ApplicationForm} from "@/app/applications/ApplicationForm/ApplicationForm";
import {ApplicationList} from "@/app/applications/ApplicationList/ApplicationList";
import {Header} from "@/app/applications/Header/Header";
import {applicationRepository} from '@/repositories';
import styles from "./page.module.css";

export default async function ApplicationsPage() {
    const applications = await applicationRepository.getAll();

    return (
        <div className={styles.mainGrid}>
            <Header/>
            <ApplicationList applications={applications}/>
            <ApplicationForm/>
        </div>
    );
}