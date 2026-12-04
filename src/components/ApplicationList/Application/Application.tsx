import type {Application as ApplicationProps} from "@/entities";
import "./Application.css";

export const Application = (props: ApplicationProps) => {
    const {status, createdAt} = props;

    return (
        <div className="application box">
            <div className="application__company">

            </div>

            <div className="application__info">
                <div className={`info__status ${status.status}`}>
                    {status.status}
                </div>
                <div className="info__date">
                    {createdAt.toLocaleDateString()}
                </div>
                <button className="info__btn">
                    <span></span>
                </button>
            </div>
        </div>
    );
};