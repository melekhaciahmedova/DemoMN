type BackendErrorResponse = {
    success?: boolean;
    message?: string;
    errors?: Record<string, string[]>;
    title?: string;
    status?: number;
    traceId?: string;
};

type ParsedErrors = Record<string, string[]>;

export default function useErrorConvert(errorData: BackendErrorResponse | string): ParsedErrors {
    const errors: ParsedErrors = {};

    if (!errorData) return errors;

    if (typeof errorData === 'string') {
        return parseMessageErrors(errorData);
    }

    if (errorData.errors && typeof errorData.errors === 'object') {
        Object.entries(errorData.errors).forEach(([field, messages]) => {
            const normalizedField = normalizeField(field);

            if (!errors[normalizedField]) {
                errors[normalizedField] = [];
            }

            errors[normalizedField].push(...messages);
        });

        return errors;
    }

    if (errorData.message) {
        return parseMessageErrors(errorData.message);
    }

    return errors;
}

function parseMessageErrors(message: string): ParsedErrors {
    const errors: ParsedErrors = {};
    const parts = message.split('|');

    parts.forEach((part) => {
        const trimmed = part.trim();

        let field = '';
        let errorMessage = trimmed;

        if (trimmed.includes(':')) {
            const [f, ...rest] = trimmed.split(':');
            field = normalizeField(f.replace(/'/g, '').trim());
            errorMessage = rest.join(':').trim();
        } else {
            const match = trimmed.match(/'(.+?)'/);
            if (match) {
                field = normalizeField(match[1].trim());
                errorMessage = trimmed.replace(match[0], '').trim();
            }
        }

        if (field) {
            if (!errors[field]) {
                errors[field] = [];
            }

            errors[field].push(errorMessage);
        }
    });

    return errors;
}

function normalizeField(field: string) {
    return field.trim().toLowerCase();
}
