import { useCallback, useState } from 'react';

export const useForm = (initialSchema: any[]) => {
    const [schema] = useState(initialSchema);
    const [values, setValues] = useState<Record<string, any>>({});

    const handleChange = useCallback((name: string, value: any) => {
        setValues((prev) => ({ ...prev, [name]: value }));
    }, []);

    const setFormValues = (data: Record<string, any>) => {
        setValues(data);
    };

    return { schema, values, handleChange, setFormValues };
};
