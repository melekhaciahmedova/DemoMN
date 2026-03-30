import { httpRequest } from '@/services/api/httpsRequest';
import API_CONTROLLER from '@/services/config/api.config';

class DriveService {
    // ✅ STRING olmalıdır
    private baseUrl = API_CONTROLLER.drive('');

    private buildUrl(endpoint: string) {
        return `${this.baseUrl}${endpoint}`;
    }

    async listFiles(params?: {
        uploader_id?: string;
        chat_id?: string;
        project_id?: string;
        category_id?: string;
        limit?: number;
        offset?: number;
        presign?: boolean;
        include_thumbnails?: boolean;
        path?: string;
    }) {
        const query = new URLSearchParams();
        Object.entries(params || {}).forEach(([key, val]) => {
            if (val !== undefined && val !== null) query.append(key, String(val));
        });

        const url = this.buildUrl(`/drive/list?path=${params?.path ?? '.'}`);
        return httpRequest<any>(url, { method: 'GET' });
    }

    async presignUpload(payload: { content_type: string; object_name: string }) {
        const url = this.buildUrl(`/drive/files/presign`);
        return httpRequest<any>(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
    }

    async initUpload(payload: {
        filename: string;
        mime_type: string;
        size_bytes: number;
        project_id?: string;
        category_id?: string;
        chat_id?: string;
        uploader_id?: string;
        metadata?: Record<string, any>;
    }) {
        const url = this.buildUrl(`/drive/files/upload/init`);
        return httpRequest<any>(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
    }

    async uploadFile(
        file: File,
        query?: {
            uploader_id?: string;
            chat_id?: string;
            project_id?: string;
            category_id?: string;
        }
    ) {
        const formData = new FormData();
        formData.append('file', file);

        const queryStr = new URLSearchParams(query as any).toString();
        const url = this.buildUrl(`/drive/files/upload${queryStr ? `?${queryStr}` : ''}`);

        return httpRequest<any>(url, {
            method: 'POST',
            body: formData,
        });
    }

    async registerFile(payload: {
        bucket: string;
        object_name: string;
        filename: string;
        mime_type: string;
        size_bytes: number;
        uploader_id?: string;
        project_id?: string;
        chat_id?: string;
        category_id?: string;
        encryption_iv?: string;
        encryption_key_ref?: string;
    }) {
        const url = this.buildUrl(`/drive/files/files/register`);
        return httpRequest<any>(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
    }

    async getFile(media_id: string, options?: { presign?: boolean; include_thumbnail?: boolean }) {
        const query = new URLSearchParams();
        if (options?.presign) query.append('presign', String(options.presign));
        if (options?.include_thumbnail) query.append('include_thumbnail', String(options.include_thumbnail));

        const url = this.buildUrl(`/drive/files/${media_id}?${query.toString()}`);
        return httpRequest<any>(url, { method: 'GET' });
    }

    async getThumbnail(media_id: string, size = 256) {
        const url = this.buildUrl(`/drive/files/${media_id}/thumbnail?size=${size}`);
        return httpRequest<any>(url, { method: 'GET' });
    }
}

export const driveService = new DriveService();
