import type {Application as ApplicationProps} from "@/types";
import "./Application.css";

export const Application = (props: ApplicationProps) => {
    const {company, position, status, date, domain} = props;

    return (
        <div className="application box">
            <div className="application__company">
                {domain ?
                    <img className="company__logo"
                         src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
                         alt={`${company} logo`}
                         width={48}
                         height={48}
                    />
                    : <div className="company__logo-default">{company[0]}</div>
                }


                <div className="company__title">
                    <h3 className="title-3">{company}</h3>
                    <p className="application__position">{position}</p>
                </div>
            </div>

            <div className="application__info">
                <div className={`info__status ${status}`}>{
                    status}
                </div>
                <div className="info__date">
                    {date}
                </div>
                <button className="info__btn">
                    <span></span>
                </button>
            </div>
        </div>
    );
};