import styles from '../../styles/sections/ModerationActions.module.scss';
import buttonStyles from '../../styles/ui/Button.module.scss';
import { StatusBadge } from '../ui/StatusBadge.tsx';
import { Notice } from '../ui/Notice.tsx';
import { getStatus } from '../../features/examples/status.ts';
import { getErrorMessage } from '../../api/getErrorMessage.ts';
import type { CheckValue } from '../../types/types.ts';
import type { CheckKey, State } from '../../types/submission.ts';
import checkIcon from '../../assets/icons/check-white.svg';
import xIcon from '../../assets/icons/x-brand.svg';

interface ModerationActionsProps {
    state: State;
    checks: Record<CheckKey, CheckValue>;
    isBusy: boolean;
    message: string;
    error: unknown;
    onPublish: () => void;
    onSave: () => void;
    onReject: () => void;
    onDelete: () => void;
}

export function ModerationActions({ state, checks, isBusy, message, error, onPublish, onSave, onReject, onDelete }: ModerationActionsProps) {
    const counted = Object.values(checks).filter((value) => value !== 'na');
    const passed = counted.filter((value) => value === 'yes').length;

    return (
        <aside className={styles.aside} aria-label="Дії із заявкою">
            <div className={styles.status}>
                <p className={styles.caption}>
                    {state === 'published' ? 'Статус на сайті' : 'Після публікації отримає статус'}
                </p>
                <StatusBadge status={getStatus(checks)} />
                <p className={styles.muted}>«Так» у {passed} з {counted.length} ознак, що стосуються місця.</p>
            </div>

            <hr className={styles.divider} />

            <div className={styles.actions}>
                {state !== 'published' && (
                    <button
                        type="button"
                        className={`${buttonStyles.button} ${buttonStyles.primary}`}
                        disabled={isBusy}
                        onClick={onPublish}
                    >
                        <img src={checkIcon} alt="" className={buttonStyles.icon} />
                        <span>Зберегти й опублікувати</span>
                    </button>
                )}
                <div className={styles.pair}>
                    <button
                        type="button"
                        className={`${buttonStyles.button} ${buttonStyles.secondary}`}
                        disabled={isBusy}
                        onClick={onSave}
                    >
                        Зберегти
                    </button>
                    {state !== 'rejected' && (
                        <button
                            type="button"
                            className={`${buttonStyles.button} ${buttonStyles.secondary}`}
                            disabled={isBusy}
                            onClick={onReject}
                        >
                            {state === 'published' ? 'Зняти з публікації' : 'Відхилити'}
                        </button>
                    )}
                </div>
                <button
                    type="button"
                    className={`${buttonStyles.button} ${buttonStyles.ghost}`}
                    disabled={isBusy}
                    onClick={onDelete}
                >
                    <img src={xIcon} alt="" className={buttonStyles.icon} />
                    <span>Видалити заявку</span>
                </button>
            </div>

            <div role="status">
                {message && <Notice variant="success" title={message} text="Зміни вже в базі." />}
            </div>
            {error !== null && (
                <Notice variant="error" title="Не вийшло" text={getErrorMessage(error, 'Спробуйте ще раз.')} />
            )}
        </aside>
    );
}
