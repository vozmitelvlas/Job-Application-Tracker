import {Application} from "@/components/ApplicationList/Application/Application.tsx";
import {mockApplications} from "@/data";
import {useState} from "react";
import "./ApplicationList.css";

export const ApplicationList = () => {
    const [applications, setApplications] = useState(mockApplications);
    const count = applications.length;

    return (
        <section className="application__list">
            <ul className="list">
                {applications.map(item => (
                    <li key={item.id}>
                        <Application
                            {...item}
                        />
                    </li>
                ))}
            </ul>

            <div className="application__list--caption">
                Showing 1-{count} of {count} applications
            </div>
        </section>
    );
};