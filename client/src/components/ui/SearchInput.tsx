import styles from '../../styles/ui/SearchInput.module.scss';
import searchIcon from '../../assets/icons/search-muted.svg';

interface SearchInputProps {
    value: string;
    setValue: (value: string) => void;
}

function SearchInput({ value, setValue }: SearchInputProps) {
    return (
        <div className={styles.search}>
            <img src={searchIcon} alt="" className={styles.icon} />
            <input
                type="search"
                className={styles.input}
                placeholder="Пошук за назвою або адресою"
                maxLength={100}
                aria-label="Пошук за назвою або адресою"
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
        </div>
    )
}

export default SearchInput;
