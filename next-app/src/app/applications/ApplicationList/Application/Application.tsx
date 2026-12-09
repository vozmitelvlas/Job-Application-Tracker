import {type Application as ApplicationProps, getStatusLabel} from "@/entities";
import styles from "./Application.module.css";

export const Application = (props: ApplicationProps) => {
    const {status} = props;

    return (
        <div className={`${styles.application} box`}>
            <div className={styles.applicationContent}>
                <h3 className="title-3">
                    {status.status}
                </h3>
                <p className="text">
                    Frontend Developer • Company Name
                </p>
                <div className={styles.applicationStatus}>
                    <svg
                        width="24"
                        height="24"
                        className={styles[status.status]}
                    >
                        <use href={`/icons.svg#${status.status}`}/>
                    </svg>
                    <span>{getStatusLabel(status)}</span>
                </div>
            </div>

            <div className={styles.applicationStatusStyled}>
                <span className={styles[status.status]}>
                    {status.status}
                </span>
            </div>
        </div>
    );
};