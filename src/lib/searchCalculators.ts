// Lower-case, turn "VO₂" into "vo2", and drop spaces and punctuation.
const squash = (text: string) => text.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');

/** Calculators whose title or description contains every word of the query. */
export function searchCalculators<T extends { title: string; description: string }>(
    calculators: T[],
    query: string
): T[] {
    const words = query.split(/\s+/).map(squash).filter(Boolean);
    return calculators.filter((calc) => {
        const text = squash(`${calc.title} ${calc.description}`);
        return words.every((word) => text.includes(word));
    });
}
