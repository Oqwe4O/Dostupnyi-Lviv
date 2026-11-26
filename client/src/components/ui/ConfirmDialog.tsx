import { useEffect, useRef } from 'react';
import styles from '../../styles/ui/ConfirmDialog.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import xIcon from '../../assets/icons/x-white.svg';

interface ConfirmDialogProps {
    isOpen: boolean;
    title: string;
    text: string;
    confirmText: string;
    isPending?: boolean;
    onConfirm: () => void;
    onClose: () => void;
}

export function ConfirmDialog({ isOpen, title, text, confirmText, isPending, onConfirm, onClose }: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);

    return (
        <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="dialog-title" onClose={onClose}>
            <h2 id="dialog-title" className={styles.title}>{title}</h2>
            <p className={styles.text}>{text}</p>
            <div className={styles.actions}>
                <button type="button" className={`${buttonStyles.button} ${buttonStyles.secondary}`} onClick={onClose}>
                    Скасувати
                </button>
                <button
                    type="button"
                    className={`${buttonStyles.button} ${buttonStyles.primary}`}
                    disabled={isPending}
                    onClick={onConfirm}
                >
                    <img src={xIcon} alt="" className={buttonStyles.icon} />
                    <span>{confirmText}</span>
                </button>
            </div>
        </dialog>
    );
}
