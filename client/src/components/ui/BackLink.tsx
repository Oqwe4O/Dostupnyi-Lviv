import { Link } from 'react-router';
import styles from '../../styles/ui/BackLink.module.scss';
import backIcon from '../../assets/icons/back-brand.svg';

interface BackLinkProps {
    to: string;
    text: string;
}

export function BackLink({ to, text }: BackLinkProps) {
    return (
        <Link to={to} className={styles.back}>
            <img src={backIcon} alt="" className={styles.icon} />
            {text}
        </Link>
    );
}
