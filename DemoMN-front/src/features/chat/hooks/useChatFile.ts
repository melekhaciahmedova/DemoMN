import { useEffect, useState } from 'react';

import { driveService } from '@/modules/chat/services/drive/drive.service';

export const useChatFile = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('all');
    const [selectedFile, setSelectedFile] = useState<any>(null);
    const [files, setFiles] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const onOpenChange = (isOpen: boolean) => {
        setOpen(isOpen);
    };

    const onConfirm = (file: any) => {
        console.log('Selected file:', file);
    };

    const filteredFiles =
        activeTab === 'all'
            ? files
            : files.filter((f) => (activeTab === 'videos' ? f.type === 'video' : f.type === 'image'));

    useEffect(() => {
        if (!open) return;
        const fetchFiles = async () => {
            try {
                setLoading(true);

                const res = await driveService.listFiles({ path: '.' });

                const list = Array.isArray(res?.items) ? res.items : [];

                const mappedFiles = list
                    .filter((f: any) => !f.is_dir)
                    .map((f: any) => {
                        const ext = f.name.split('.').pop()?.toLowerCase();

                        const type = ['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext ?? '')
                            ? 'image'
                            : ['mp4', 'mov', 'avi', 'webm'].includes(ext ?? '')
                              ? 'video'
                              : 'file';

                        return {
                            id: f.path,
                            name: f.name,
                            path: f.path,
                            type,
                            size: f.size,
                            modified_at: f.modified_utc,
                        };
                    });

                setFiles(mappedFiles);
            } catch (error) {
                console.error('Drive list error', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFiles();
    }, [open]);

    return {
        menuOpen,
        setMenuOpen,
        open,
        setOpen,
        activeTab,
        setActiveTab,
        selectedFile,
        setSelectedFile,
        filteredFiles,
        loading,
        onOpenChange,
        onConfirm,
    };
};
