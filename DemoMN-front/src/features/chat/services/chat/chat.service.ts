import { httpRequest } from '@/services/api/httpsRequest';
import API_CONTROLLER from '@/services/config/api.config';

class ChatService {
    private chatUrl = (endpoint = '') => `${API_CONTROLLER.chat(endpoint)}`;

    // ✅ List all chats
    async getChats(params?: {
        skip?: number;
        limit?: number;
        read_filter?: 'all' | 'read' | 'unread';
        search?: string;
    }) {
        const query = new URLSearchParams();

        query.append('skip', String(params?.skip ?? 0));
        query.append('limit', String(params?.limit ?? 50));
        query.append('read_filter', params?.read_filter ?? 'all');

        if (params?.search) query.append('search', params.search);

        const url = this.chatUrl(`?${query.toString()}`);
        return httpRequest<any>(url, { method: 'GET' });
    }

    // ✅ Create a new chat
    async createChat(payload: Record<string, any>) {
        const url = this.chatUrl();
        return httpRequest<any>(url, {
            method: 'POST',
            body: JSON.stringify(payload),
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // ✅ Get chat by ID
    async getChatById(chatId: string) {
        const url = this.chatUrl(`/${chatId}`);
        return httpRequest<any>(url, { method: 'GET' });
    }

    // ✅ Update chat (PATCH)
    async updateChat(chatId: string, payload: Record<string, any>) {
        const url = this.chatUrl(`/${chatId}`);
        return httpRequest<any>(url, {
            method: 'PATCH',
            body: JSON.stringify(payload),
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // ✅ Get chat info
    async getChatInfo(chatId: string) {
        const url = this.chatUrl(`/${chatId}/info`);
        return httpRequest<any>(url, { method: 'GET' });
    }

    // ==============================
    // 🔹 TEMPLATES
    // ==============================

    // ✅ List all templates
    async getTemplates(skip: number = 0, limit: number = 50) {
        const url = this.chatUrl(`/templates?skip=${skip}&limit=${limit}`);
        return httpRequest<any>(url, { method: 'GET' });
    }

    // ✅ Create a new template
    async createTemplate(payload: Record<string, any>) {
        const url = this.chatUrl(`/templates`);
        return httpRequest<any>(url, {
            method: 'POST',
            body: JSON.stringify(payload),
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // ✅ Update a template
    async updateTemplate(templateId: string, payload: Record<string, any>) {
        const url = this.chatUrl(`/templates/${templateId}`);
        return httpRequest<any>(url, {
            method: 'PATCH',
            body: JSON.stringify(payload),
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // ✅ List templates for a specific chat
    async getTemplatesForChat(chatId: string) {
        const url = this.chatUrl(`/${chatId}/templates`);
        return httpRequest<any>(url, { method: 'GET' });
    }

    // ✅ Send a template message to a chat
    async sendTemplateMessage(chatId: string, templateId: string, payload?: Record<string, any>) {
        const url = this.chatUrl(`/${chatId}/templates/${templateId}/send`);
        return httpRequest<any>(url, {
            method: 'POST',
            body: payload ? JSON.stringify(payload) : undefined,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    // ==============================
    // 🔹 MESSAGES
    // ==============================

    // ✅ List messages in a chat
    async listMessages(chatId: string, skip: number = 0, limit: number = 50) {
        const url = this.chatUrl(`/${chatId}/messages?skip=${skip}&limit=${limit}`);
        return httpRequest<any>(url, { method: 'GET' });
    }
    async createMessage(chatId: string, payload: { body: string }) {
        const url = `https://microsol-support.azizov.xyz/api/v1/chats/${chatId}/messages`;

        return httpRequest<any>(url, {
            method: 'POST',
            body: JSON.stringify(payload),
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    // ✅ Upload message attachment
    async uploadMessageAttachment(chatId: string, file: File, extra?: Record<string, any>) {
        try {
            const formData = new FormData();
            formData.append('file', file);

            const driveUrl = `${API_CONTROLLER.drive('/drive/files/upload')}`;
            const uploadRes = await httpRequest<any>(driveUrl, {
                method: 'POST',
                body: formData,
            });

            const payload = {
                type: 'file',
                file_name: file.name,
                file_type: file.type,
                file_size: file.size,
                file_url: uploadRes?.data?.file_url || uploadRes?.file_url,
                caption: extra?.caption || '',
            };

            const messageUrl = `https://microsol-support.azizov.xyz/api/v1/chats/${chatId}/messages`;
            return await httpRequest<any>(messageUrl, {
                method: 'POST',
                body: JSON.stringify(payload),
                headers: { 'Content-Type': 'application/json' },
            });
        } catch (error) {
            console.error('❌ uploadMessageAttachment error:', error);
            throw error;
        }
    }
}

export const chatService = new ChatService();
