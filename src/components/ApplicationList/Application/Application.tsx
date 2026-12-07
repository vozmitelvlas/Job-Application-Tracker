import {type Application as ApplicationProps, getStatusLabel} from "@/entities";
import "./Application.css";

export const Application = (props: ApplicationProps) => {
    const {status} = props;

    return (
        <div className="application box">
            <div className="application__content">
                <h3 className="title-3">
                    {status.status}
                </h3>
                <p className="text">
                    Frontend Developer • Company Name
                </p>
                <div className="application__status">
                    <svg
                        width="24"
                        height="24"
                        className={status.status}
                    >
                        <use href={`/icons.svg#${status.status}`}/>
                    </svg>
                    <span>{getStatusLabel(status)}</span>
                </div>
            </div>

            <div className="application__status-styled">
                <span className={status.status}>
                    {status.status}
                </span>
            </div>
        </div>
    );
};