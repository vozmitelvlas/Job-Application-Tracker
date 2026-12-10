import {createApplication} from "@/app/applications/actions";
import styles from './ApplicationForm.module.css';

export const ApplicationForm = () => {
    return (
        <div className={styles.applicationForm}>
            <h2 className="title-2">
                Add Application
            </h2>
            <form className={styles.formContent} action={createApplication}>
                <label htmlFor="status">
                    <span className="title-3">Status</span>
                    <select
                        id="status"
                        name="status"
                        className="box"
                    >
                        <option value="sent">Applied</option>
                        <option value="interview">Interview</option>
                        <option value="rejected">Rejected</option>
                        <option value="withdrawn">Withdrawn</option>
                        <option value="offer">Offer</option>
                    </select>
                </label>
                <label htmlFor="date">
                    <span className="title-3">Date</span>
                    <input
                        id="date"
                        type="date"
                        className="box"
                        name="createdAt"
                    />
                </label>

                <button type="submit" className="primary">
                    Add Application
                </button>
            </form>
        </div>
    );
};