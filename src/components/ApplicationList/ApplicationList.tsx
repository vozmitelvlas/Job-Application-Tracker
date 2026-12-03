import {Application} from "@/components/ApplicationList/Application/Application.tsx";
import {StatusFilter} from "./StatusFilter/StatusFilter";
import type {ApplicationStatus} from "@/types";
import {mockApplications} from "@/data";
import {useState} from "react";
import "./ApplicationList.css";

export const ApplicationList = () => {
    const [applications] = useState(mockApplications);
    const [status, setStatus] = useState<'All' | ApplicationStatus>('All');

    const filteredApplications = status !== 'All'
        ? applications.filter(item => item.status === status)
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