import styles from '../../styles/ui/ExampleReaction.module.scss';
import { ReactionButton } from './ReactionButton.tsx';
import { useReaction } from '../../hooks/useReaction.ts';

interface ExampleReactionProps {
    exampleId: number;
    count: number;
    withHint?: boolean;
    onReacted?: () => void;
}

export function ExampleReaction({ exampleId, count, withHint, onReacted }: ExampleReactionProps) {
    const reaction = useReaction(exampleId, count, onReacted);

    const button = (
        <ReactionButton count={reaction.count} isActive={reaction.isActive} onClick={reaction.toggle} />
    );

    if (!withHint) return button;

    return (
        <div className={styles.reaction}>
            {button}
            <span className={styles.hint}>
                {reaction.isActive ? 'Ви позначили як корисне. Натисніть ще раз, щоб скасувати' : 'Позначте, якщо приклад корисний'}
            </span>
        </div>
    );
}
