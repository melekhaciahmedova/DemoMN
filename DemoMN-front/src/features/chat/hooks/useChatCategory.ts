import { useState } from 'react';

import { useAuthStore } from '@/modules/auth/store/authStore';
import { chatService } from '@/modules/chat/services/chat/chat.service';

export const useChatCategory = () => {
    // AUTH STORE
    const { user } = useAuthStore();
    const token = user.accessToken ?? '';

    // API URLS
    const urls = {
        getCategory: `${import.meta.env.VITE_BASE_URL_TWO}/api/v1/chats/categories`,
        createCategory: `${import.meta.env.VITE_BASE_URL_TWO}/api/v1/chats`,
    };

    // Headers for API requests
    const headers = {
        Authorization: `Bearer ${token}`,
    };

    // Params for GET requests
    const params = {
        method: urls.getCategory ? 'GET' : urls.createCategory ? 'POST' : '',
        headers: headers,
    };

    // CATEGORY MODAL STATES
    const [selectedCategory, setSelectedCategory] = useState<any>(null);
    const [tempCategory, setTempCategory] = useState<any>(null);
    const [isCatalogOpen, setIsCatalogOpen] = useState(false);

    const [loading, setLoading] = useState(false);

    const [categories, setCategories] = useState<any[]>([]);

    // HANDLE CATEGORY SELECTION CHANGE
    const handleCatalogChange = (sel: any) => {
        // If sel is array return first element else return sel
        const picked = Array.isArray(sel) ? sel[0] : sel;
        setTempCategory(picked || null);
    };

    // SELECTED PROBLEM CATEGORY and SEND THE SERVER
    const handleSaveCategory = async () => {
        if (!tempCategory || loading) return;

        try {
            setLoading(true);

            const payload = {
                category_id: tempCategory.value,
            };
            await chatService.createChat(payload);

            // 🔥 YENİ CHAT YARANDI EVENT
            window.dispatchEvent(new Event('chat-created'));

            setSelectedCategory(tempCategory);
            setIsCatalogOpen(false);
            setTempCategory(null);
        } catch (error) {
            console.error('Chat create error', error);
        } finally {
            setLoading(false);
        }
    };

    // CANCEL CATEGORY SELECTION
    const handleCancel = () => {
        setIsCatalogOpen(false);
        setTempCategory(null);
    };

    // REMOVE SELECTED CATEGORY
    const handleRemoveCategory = () => {
        setSelectedCategory(null);
    };

    // CREATE CATEGORY API CALL
    const handleCreateCategory = async () => {
        try {
            const res = await fetch(urls.createCategory, params);

            if (!res.ok) {
                console.log(res.status);
            }

            const data = await res.json();
            console.log(data, 'Created Category Data Result');
        } catch (error) {
            console.log(error);
        }
    };

    const getProblemCategories = async () => {
        try {
            const res = await fetch(urls.getCategory, {
                method: 'GET',
                headers,
            });

            if (!res.ok) return;

            const data = await res.json();

            setCategories(
                data.map((item: any) => ({
                    label: item.name, // Catalog üçün görünən text
                    value: item.id, // unique id
                    raw: item, // istəsən sonra tam obyektə çatmaq üçün
                }))
            );
        } catch (error) {
            console.log(error);
        }
    };

    return {
        tempCategory,
        selectedCategory,
        isCatalogOpen,
        setTempCategory,
        setSelectedCategory,
        setIsCatalogOpen,
        handleCatalogChange,
        handleSaveCategory,
        handleCancel,
        handleRemoveCategory,
        getProblemCategories,
        handleCreateCategory,
        categories,
    };
};
