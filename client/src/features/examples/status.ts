import type { CheckValue, Status } from '../../types/types.ts';
import type { CheckKey } from '../../types/submission.ts';

export function getStatus(checks: Record<CheckKey, CheckValue>): Status {
    if (checks.entrance === 'no' || checks.width === 'no') return 'bad';

    const values = Object.values(checks).filter((value) => value !== 'na');
    if (values.length === 0) return 'bad';

    const percent = (values.filter((value) => value === 'yes').length / values.length) * 100;

    if (percent >= 80) return 'good';
    if (percent >= 50) return 'partial';
    return 'bad';
}
