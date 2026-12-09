'use client';
import {useState} from "react";
import {Application} from "./Application/Application";
import {StatusFilter} from "./StatusFilter/StatusFilter";
import type {ApplicationStatus, Application as ApplicationT} from "@/entities";
import styles from "./ApplicationList.module.css";

interface ApplicationListProps {
    applications: ApplicationT[];
}

export const ApplicationList = (props: ApplicationListProps) => {
    const {applications} = props;

    const [status, setStatus] = useState<'all' | ApplicationStatus>('all');

    const filteredApplications = status !== 'all'
        ? applications.filter(item => item.status.status === status)
        : applications;

    return (
        <section className={styles.applicationContent}>
            <StatusFilter value={status} handleSelect={setStatus}/>

            <ul className={styles.list}>
                {filteredApplications.map(item => (
                    <li key={item.id}>
                        <Application
                            {...item}
                        />
                    </li>
                ))}
            </ul>
        </section>
    );
};