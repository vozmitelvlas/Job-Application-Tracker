import {ApplicationForm, ApplicationList, Header} from "@/components";
import type {Application, NewApplication} from "@/types";
import {mockApplications} from "@/data";
import {useState} from "react";

export const App = () => {
    const [applications, setApplications] = useState<Application[]>(mockApplications);

    const onAddApplication = (values: NewApplication) => {
        setApplications(prev => ([
            ...prev,
            {
                id: crypto.randomUUID(),
                domain: '',
                ...values,
            }
        ]));
    };

    return (
        <main className="main">
            <div className="container">
                <div className="main__grid box">
                    <Header/>
                    <ApplicationList applications={applications}/>
                    <ApplicationForm onAddApplication={onAddApplication}/>
                </div>
            </div>
        </main>
    );
};
