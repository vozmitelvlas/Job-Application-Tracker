import {ApplicationForm, ApplicationList, Header} from "@/components";
import type {ApplicationId, VacancyId} from "@/entities/ids.ts";
import type {Application, NewApplication} from "@/entities";
import {useEffect, useState} from "react";
import {InMemoryApplicationRepository} from "@/repositories";

const repository = new InMemoryApplicationRepository();

export const App = () => {
    const [applications, setApplications] = useState<Application[]>([]);

    useEffect(() => {
        repository.getAll().then(setApplications);
    }, []);

    const onAddApplication = (values: NewApplication) => {
        setApplications(prev => ([
            ...prev,
            {
                ...values,
                id: crypto.randomUUID() as ApplicationId,
                vacancyId: crypto.randomUUID() as VacancyId,
                createdAt: new Date,
                status: {
                    status: "sent",
                    sentAt: new Date(),
                }
            }
        ]));
    };

    return (
        <main className="main">
            <div className="container">
                <div className="box main__grid">
                    <Header/>
                    <ApplicationList applications={applications}/>
                    <ApplicationForm onAddApplication={onAddApplication}/>
                </div>
            </div>
        </main>
    );
};
