export default function useNormalize<T>(obj: T): T {
    if (obj === null || obj === undefined || obj === 0) return undefined as T;

    if (obj instanceof Date) {
        return obj.toISOString() as T;
    }

    if (typeof obj === 'string') {
        const trimmed = obj.trim();
        return (trimmed === '' ? undefined : trimmed) as T;
    }

    if (Array.isArray(obj)) {
        return obj
            .map((item) => useNormalize(item))
            .filter((item) => item !== undefined && item !== null && item !== 0) as T;
    }

    if (typeof obj === 'object') {
        const normalizedObj: Record<string, any> = {};

        Object.entries(obj as Record<string, any>).forEach(([key, value]) => {
            const normalizedValue = useNormalize(value);

            if (
                normalizedValue !== undefined &&
                normalizedValue !== null &&
                normalizedValue !== '' &&
                normalizedValue !== 0
            ) {
                normalizedObj[key] = normalizedValue;
            }
        });

        return normalizedObj as T;
    }

    return obj;
}
