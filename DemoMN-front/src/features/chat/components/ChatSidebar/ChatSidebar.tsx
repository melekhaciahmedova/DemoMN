import React from 'react';

import { chatService } from '@/modules/chat/services/chat/chat.service';
import { useSelectedChatStore } from '@/modules/chat/store/selectedChat';

import { SearhchIcon } from '@/shared/filter/shared/icons';

import { S_Avatar, S_Badge, S_Input } from '@/ui';
import S_Chips from '@/ui/chips';

import styles from '../../style.module.css';
import { SidebarMessage } from '../../types/types';

const FILTER_TABS = [
    { key: 'all', label: 'Hamısı', type: 'outlined-fill' },
    { key: 'unread', label: 'Oxunmamış', type: 'outlined-fill' },
] as const;

type TabKey = 'all' | 'unread';

const ChatSidebar: React.FC = () => {
    const { setSelectedChat, selectedChat } = useSelectedChatStore();

    const [searchedText, setSearchedText] = React.useState('');
    const [selectedFilterTab, setSelectedFilterTab] = React.useState<TabKey>('all');

    const [allChats, setAllChats] = React.useState<SidebarMessage[]>([]);
    const [unreadChats, setUnreadChats] = React.useState<SidebarMessage[]>([]);
    const [unreadCount, setUnreadCount] = React.useState(0);
    // ======================
    // FETCH
    // ======================

    React.useEffect(() => {
        const fetchChats = async () => {
            try {
                const [allRes, unreadRes] = await Promise.all([
                    chatService.getChats({
                        skip: 0,
                        limit: 50,
                        read_filter: 'all',
                    }),
                    chatService.getChats({
                        skip: 0,
                        limit: 50,
                        read_filter: 'unread',
                    }),
                ]);

                console.log(allRes, 'dkdkdk');

                const mapFn = (res: any[], isReaded: boolean): SidebarMessage[] =>
                    (Array.isArray(res) ? res : []).map((item: any) => ({
                        chatId: item.id,
                        name: item.customer_name || '—',
                        subtext: item.project_name || item.category_name || '—',
                        date: new Date(item.updated_at).toLocaleString(),
                        status: item.status,
                        isReaded,
                        chatName: item.chat_name || item.project_name || item.category_name || '—',
                    }));

                const allMapped = mapFn(allRes, true);
                const unreadMapped = mapFn(unreadRes, false);

                setAllChats(allMapped);
                setUnreadChats(unreadMapped);
                setUnreadCount(unreadMapped.length);
            } catch (err) {
                console.error('Chat fetch error:', err);
            }
        };

        fetchChats();
    }, []);

    // ======================
    // ACTIVE LIST (NO REQUEST)
    // ======================
    const visibleChats = selectedFilterTab === 'unread' ? unreadChats : allChats;

    // ======================
    // SEARCH (FRONTEND)
    // ======================
    const filteredChats = React.useMemo(() => {
        if (!searchedText.trim()) return visibleChats;

        const q = searchedText.toLowerCase();
        return visibleChats.filter(
            (msg) => msg.name.toLowerCase().includes(q) || msg.subtext.toLowerCase().includes(q)
        );
    }, [searchedText, visibleChats]);

    // ======================
    // SELECT CHAT
    // ======================
    const handleSelectMessage = (msg: SidebarMessage) => {
        setSelectedChat(msg);

        // local UI update
        setAllChats((prev) => prev.map((m) => (m.chatId === msg.chatId ? { ...m, isReaded: true } : m)));

        setUnreadChats((prev) => prev.filter((m) => m.chatId !== msg.chatId));

        setUnreadCount((c) => Math.max(0, c - 1));
    };

    return (
        <div className={styles.sidebar}>
            <div className={styles.searchWrapper}>
                <S_Input
                    value={searchedText}
                    onChange={(e) => setSearchedText(e.target.value)}
                    placeholder="Axtar"
                    icon={<SearhchIcon width={16} height={16} />}
                />
            </div>

            <div className={styles.filterChips}>
                {FILTER_TABS.map((f) => {
                    const isActive = selectedFilterTab === f.key;
                    return (
                        <div
                            key={f.key}
                            onClick={() => setSelectedFilterTab(f.key)}
                            className={`${styles.chipItem} ${isActive ? styles.chipItemActive : ''}`}
                        >
                            <S_Chips
                                type={isActive ? 'fill' : f.type}
                                label={f.key === 'unread' ? `${f.label} ${unreadCount}` : f.label}
                            />
                        </div>
                    );
                })}
            </div>

            <div className={styles.messageList}>
                {filteredChats.map((msg) => (
                    <div
                        key={msg.chatId}
                        onClick={() => handleSelectMessage(msg)}
                        className={`
                            ${styles.messageItem}
                            ${selectedChat?.chatId === msg.chatId ? styles.messageItemActive : ''}
                            ${!msg.isReaded ? styles.unreadMessage : ''}
                        `}
                    >
                        <S_Avatar online size="md" bgColor="var(--background-tertitary, #ebebeb)" />

                        <div className={styles.messageInfo}>
                            <div className={styles.nameRow}>
                                <span className={styles.name}>{msg.name}</span>
                            </div>
                            <div className={styles.subtext}>{msg.subtext}</div>
                        </div>

                        <div className={styles.messageDate}>
                            <S_Badge showIcon={false} status={msg.status} text={msg.status} />
                            <span className={styles.date}>{msg.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChatSidebar;
