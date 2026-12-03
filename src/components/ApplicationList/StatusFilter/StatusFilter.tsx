import './StatusFilter.css';
import type {ApplicationStatus} from "@/types";

export type StatusFilterValue = 'All' | ApplicationStatus;

interface StatusFilterProps {
    value: StatusFilterValue;
    handleSelect: (value: StatusFilterValue) => void;
}

export const StatusFilter = ({value, handleSelect}: StatusFilterProps) => {
    return (
        <div className="status-filter">
            <span>Filter by status:</span>
            <select
                value={value}
                onChange={({target}) => handleSelect(target.value as StatusFilterValue)}
                name="status-filter"
                id="status-filter"
                className="box"
            >
                <option value="All">All statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Rejected">Rejected</option>
                <option value="Reviewed">Reviewed</option>
            </select>
        </div>
    );
};