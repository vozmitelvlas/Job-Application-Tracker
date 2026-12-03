import './ApplicationForm.css';
import {type SubmitEventHandler, useState} from "react";
import type {NewApplication} from "@/types";

interface ApplicationFormProps {
    onAddApplication: (values: NewApplication) => void;
}

export const ApplicationForm = (props: ApplicationFormProps) => {
    const {onAddApplication} = props;
    const [values, setValues] = useState<NewApplication>({
        company: '',
        position: '',
        status: 'Applied',
        date: ''
    });

    const setField = (name: string, value: string) =>
        setValues(prev => ({
            ...prev,
            [name]: value
        }));

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        onAddApplication(values);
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
                        onChange={({target}) => setField('company', target.value)}
                        className="box"
                        type="text"
                        id="company"
                        placeholder="Enter company name"
                    />
                </label>
                <label htmlFor="position">
                    <span className="title-3">Position</span>
                    <input
                        className="box"
                        onChange={({target}) => setField('position', target.value)}
                        type="text"
                        id="position"
                        placeholder="Enter job title"
                    />
                </label>
                <label htmlFor="status">
                    <span className="title-3">Status</span>
                    <select
                        onChange={({target}) => setField('status', target.value)}
                        name="status"
                        id="status"
                        className="box"
                        value={values.status}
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
                        onChange={({target}) => setField('date', target.value)}
                        className="box"
                        type="date"
                        id="date"
                        placeholder="Select date"
                    />
                </label>

                <button type="submit" className="primary">
                    Add Application
                </button>
            </form>
        </div>
    );
};