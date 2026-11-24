import { CheckValue, Status } from '../generated/prisma/enums';

export interface Checks {
    entrance: CheckValue;
    handrails: CheckValue;
    width: CheckValue;
    threshold: CheckValue;
    door: CheckValue;
    callButton: CheckValue;
}

export function getStatus(checks: Checks): Status {
    if (checks.entrance === 'no' || checks.width === 'no') {
        return 'bad';
    }

    const values = [
        checks.entrance,
        checks.handrails,
        checks.width,
        checks.threshold,
        checks.door,
        checks.callButton,
    ];
    const counted = values.filter((value) => value !== 'na');

    if (counted.length === 0) {
        return 'bad';
    }

    const passed = counted.filter((value) => value === 'yes').length;
    const percent = (passed / counted.length) * 100;

    if (percent >= 80) {
        return 'good';
    }

    if (percent >= 50) {
        return 'partial';
    }

    return 'bad';
}
