import type {ApplicationStatus, Application as ApplicationT} from "@/entities";
import {Application} from "./Application/Application.tsx";
import {StatusFilter} from "./StatusFilter/StatusFilter";
import {useState} from "react";
import "./ApplicationList.css";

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
        <section className="application__list">
            <StatusFilter value={status} handleSelect={setStatus}/>

            <ul className="list">
                {filteredApplications.map(item => (
                    <li key={item.id}>
                        <Application
                            {...item}
                        />
                    </li>
                ))}
            </ul>

            <div className="application__list--caption">
                Showing 1-{filteredApplications.length} of {filteredApplications.length} applications
            </div>
        </section>
    );
};