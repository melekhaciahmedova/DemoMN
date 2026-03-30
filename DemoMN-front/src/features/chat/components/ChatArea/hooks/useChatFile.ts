import { useCallback, useState } from 'react';

import { useAuthStore } from '@/modules/auth/store/authStore';

import { showToast } from '@/ui/toast/showToast';

export const useChatFile = () => {
    const [loading, setLoading] = useState(false);
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);
    const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

    const { user } = useAuthStore();
    const token = user?.accessToken ?? '';

    const headers: HeadersInit = {
        Authorization: `Bearer ${token}`,
    };

    const handleUploadFile = useCallback(
        async (file: File) => {
            setLoading(true);

            try {
                const uploadUrl = `${import.meta.env.VITE_BASE_URL}/support-drive/drive/upload`;

                const formData = new FormData();
                formData.append('file', file);

                const res = await fetch(uploadUrl, {
                    method: 'POST',
                    body: formData,
                    headers,
                });

                if (!res.ok) {
                    // showToast('Upload error');
                    return;
                }

                const data: { path: string } = await res.json();
                setUploadedFiles((prev) => [...prev, data.path]);

                const thumbUrl = `${import.meta.env.VITE_BASE_URL}/support-drive/drive/thumbnail?path=${data.path}`;

                const thumbRes = await fetch(thumbUrl, { headers });
                if (!thumbRes.ok) {
                    // toast.error('Thumbnail error');
                    return;
                }

                const blob = await thumbRes.blob();
                setPreviewUrls((prev) => [...prev, URL.createObjectURL(blob)]);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        },
        [headers]
    );

    const handleSelectComputer = useCallback(() => {
        const input = document.createElement('input');
        input.type = 'file';

        input.onchange = async (e: Event) => {
            const target = e.target as HTMLInputElement;
            const file = target.files?.[0];
            if (!file) return;

            await handleUploadFile(file);
            target.value = '';
        };

        input.click();
    }, [handleUploadFile]);

    const handleDeleteFile = useCallback((path: string) => {
        setUploadedFiles((prev) => prev.filter((p) => p !== path));
        setPreviewUrls((prev) => prev.filter((url) => !url.includes(path)));
    }, []);

    return {
        loading,
        previewUrls,
        uploadedFiles,
        handleSelectComputer,
        handleDeleteFile,
        setPreviewUrls,
    };
};
