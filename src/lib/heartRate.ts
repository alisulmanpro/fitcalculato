// Heart rate math for the Zone 2 calculator.
// Must stay in step with public/markdown/zone-2-heart-rate-calculator/docs.md.

/** Tanaka et al. (2001): 208 − 0.7 × age, rounded. Integer math avoids float drift on .5 values. */
export function tanakaMaxHR(age: number): number {
    return Math.round((2080 - 7 * age) / 10);
}

// Lower bound of Zone 1, then the upper bound of Zones 1–5, in percent.
const MAX_HR_BOUNDS = [50, 60, 70, 80, 90, 100];
// Karvonen: Zone 2 is 50–60% of heart rate reserve, as the calculator page states.
const HRR_BOUNDS = [40, 50, 60, 70, 80, 100];

/**
 * Five training zones. Without a resting heart rate they are percentages of max HR;
 * with one they use the Karvonen (heart rate reserve) method.
 */
export function trainingZones(age: number, restingHR?: number) {
    const maxHR = tanakaMaxHR(age);
    const useKarvonen = restingHR !== undefined && restingHR > 0 && restingHR < maxHR;
    const bounds = useKarvonen ? HRR_BOUNDS : MAX_HR_BOUNDS;
    const base = useKarvonen ? restingHR : 0;
    const bpm = (percent: number) => Math.round(((maxHR - base) * percent) / 100 + base);

    return {
        maxHR,
        useKarvonen,
        zones: bounds.slice(1).map((high, i) => ({
            percentage: `${bounds[i]}% - ${high}%${useKarvonen ? ' HRR' : ''}`,
            minBpm: bpm(bounds[i]),
            maxBpm: bpm(high),
        })),
    };
}
