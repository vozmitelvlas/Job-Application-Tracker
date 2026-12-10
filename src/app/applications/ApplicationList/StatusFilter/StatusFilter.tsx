import type {ApplicationStatus} from "@/entities";
import styles from './StatusFilter.module.css';

export type StatusFilterValue = 'all' | ApplicationStatus;

interface StatusFilterProps {
    value: StatusFilterValue;
    handleSelect: (value: StatusFilterValue) => void;
}

export const StatusFilter = ({value, handleSelect}: StatusFilterProps) => {
    return (
        <div className={styles.statusFilter}>
            <span>Filter by status:</span>
            <select
                value={value}
                onChange={({target}) => handleSelect(target.value as StatusFilterValue)}
                name="status-filter"
                id="status-filter"
                className="box"
            >
                <option value="all">all statuses</option>
                <option value="offer">offer</option>
                <option value="withdrawn">withdrawn</option>
                <option value="interview">interview</option>
                <option value="rejected">rejected</option>
                <option value="sent">sent</option>
            </select>
        </div>
    );
};