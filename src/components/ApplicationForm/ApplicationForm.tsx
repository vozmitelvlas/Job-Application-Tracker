import './ApplicationForm.css';
import {type SubmitEventHandler, useState} from "react";
import type {ApplicationStatus, NewApplication} from "@/types";

interface ApplicationFormProps {
    onAddApplication: (values: NewApplication) => void;
}

const initialValues: NewApplication = {
    company: '',
    position: '',
    status: 'Applied',
    date: '',
};

export const ApplicationForm = (props: ApplicationFormProps) => {
    const {onAddApplication} = props;
    const [values, setValues] = useState<NewApplication>(initialValues);

    const setField = <K extends keyof NewApplication>(name: K, value: NewApplication[K]) =>
        setValues(prev => ({
            ...prev,
            [name]: value
        }));

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        onAddApplication(values);
        setValues(initialValues);
    };

    return (
        <div className="application__form">
            <h2 className="title-2">
                Add Application
            </h2>
            <form className="form__content" onSubmit={handleSubmit}>
                <label htmlFor="company">
                    <span className="title-3">Company</span>
                    <input
                        type="text"
                        id="company"
                        className="box"
                        value={values.company}
                        placeholder="Enter company name"
                        onChange={({target}) => setField('company', target.value)}
                    />
                </label>
                <label htmlFor="position">
                    <span className="title-3">Position</span>
                    <input
                        type="text"
                        id="position"
                        className="box"
                        value={values.position}
                        placeholder="Enter job title"
                        onChange={({target}) => setField('position', target.value)}
                    />
                </label>
                <label htmlFor="status">
                    <span className="title-3">Status</span>
                    <select
                        id="status"
                        name="status"
                        className="box"
                        value={values.status}
                        onChange={({target}) => setField('status', target.value as ApplicationStatus)}
                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Reviewed">Reviewed</option>
                    </select>
                </label>
                <label htmlFor="date">
                    <span className="title-3">Date</span>
                    <input
                        id="date"
                        type="date"
                        className="box"
                        value={values.date}
                        onChange={({target}) => setField('date', target.value)}
                    />
                </label>

                <button type="submit" className="primary">
                    Add Application
                </button>
            </form>
        </div>
    );
};