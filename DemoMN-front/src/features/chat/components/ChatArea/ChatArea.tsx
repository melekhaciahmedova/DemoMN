import React, { useEffect, useRef, useState } from 'react';

import { useAuthStore } from '@/modules/auth/store/authStore';
import { chatService } from '@/modules/chat/services/chat/chat.service';
import { useSelectedChatStore } from '@/modules/chat/store/selectedChat';

import { AttachmenIcon, SeenIcon, SendMessageIcon } from '@/shared/icons';

import { S_Avatar, S_Input } from '@/ui';
import S_FileMenu from '@/ui/file-menu';

import styles from '../../style.module.css';
import { ChatMessage, ImageMessage, TextMessage } from '../../types/types';
import { EmptyChat } from './components/EmptyChat';
import { useChatFile } from './hooks/useChatFile';

interface ChatAreaProps {
    messagesData: any[];
    inputText: string;
    setInputText: (v: string) => void;
    selectedCategory: any;
    onAddCategory: () => void;
    onRemoveCategory: () => void;
    menuOpen: boolean;
    setMenuOpen: (v: boolean) => void;
    setOpen: (v: boolean) => void;
}

const ChatArea: React.FC<ChatAreaProps> = ({
    messagesData,
    inputText,
    setInputText,
    selectedCategory,
    onAddCategory,
    onRemoveCategory,
    menuOpen,
    setMenuOpen,
    setOpen,
}) => {
    const { selectedChat } = useSelectedChatStore();
    const { user } = useAuthStore();
    const accessToken = user?.accessToken;

    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const socketRef = useRef<WebSocket | null>(null);
    const bottomRef = useRef<HTMLDivElement | null>(null);

    const { handleSelectComputer, previewUrls, uploadedFiles, handleDeleteFile } = useChatFile();
    // const sendMessage = async () => {
    //     if (!inputText.trim() || !selectedChat) return;

    // await chatService.createMessage(selectedChat.chatId, {
    //     body: inputText,
    // });

    //     setInputText('');
    // };

    const sendMessage = () => {
        if (!inputText.trim() || !selectedChat || !socketRef.current) return;

        const messagePayload = {
            event: 'chat.message.create', // serverdə istifadə olunan event adı
            payload: {
                chatId: selectedChat.chatId,
                body: inputText,
            },
        };

        // ✅ WebSocket vasitəsilə göndər
        socketRef.current.send(JSON.stringify(messagePayload));
        console.log('Sent via WS:', messagePayload); // <<<<< burda göndərilən mesajı görəcəksən

        // ✅ Lokal state-ə əlavə et
        const newMessage: ChatMessage = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
            time: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
            }),
            type: 'text',
        };

        setMessages((prev: ChatMessage[]) => [...prev, newMessage]);
        console.log('Local message added:', newMessage); // <<<<< burda local state update görünür

        setInputText('');
    };

    const sendOnEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') sendMessage();
    };

    // ✅ scroll bottom
    useEffect(() => {
        bottomRef.current?.scrollTo({
            top: bottomRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }, [messages]);

    // ✅ INTEGRATION WebSocket
    useEffect(() => {
        if (!selectedChat || !accessToken) return;

        const ws = new WebSocket(`wss://microsol-support.azizov.xyz/api/v1/chats/ws/test?token=${accessToken}`);

        socketRef.current = ws;

        ws.onopen = () => {
            console.log('WebSocket connected (integration)');
        };
        ws.onmessage = (event) => {
            console.log('WS received raw:', event.data); // <<<<< hamısı burda görünəcək

            let dataStr = event.data as string;

            if (dataStr.startsWith('Echo: ')) {
                dataStr = dataStr.replace('Echo: ', '');
            }

            try {
                const data = JSON.parse(dataStr);
                console.log('WS received parsed:', data); // <<<<< JSON parse edildikdən sonra görünür

                if (data.event === 'chat.message.created') {
                    const incomingMessage: ChatMessage = {
                        id: data.payload.message_id,
                        text: data.payload.body,
                        sender: data.payload.sender_id === user?.userId ? 'operator' : 'user',
                        time: new Date(data.payload.created_at).toLocaleTimeString(),
                        type: 'text',
                    };
                    setMessages((prev) => [...prev, incomingMessage]);
                    console.log('Message added from WS:', incomingMessage);
                }
            } catch (err) {
                console.error('Invalid WS message', err, event.data);
            }
        };

        ws.onerror = (err) => console.error('WS error', err);
        ws.onclose = () => console.log('WS closed');

        return () => ws.close();
    }, [selectedChat?.chatId, accessToken]);

    const MOCK_MESSAGES: ChatMessage[] = [
        {
            id: '1',
            text: 'Thank you for work, see you!',
            sender: 'operator',
            time: '09:00',
            type: 'text',
        },
        {
            id: '2',
            text: 'Salam. Websaytda istifadəçilər filtrələnmir.',
            sender: 'user',
            time: '09:01',
            type: 'text',
        },
        {
            id: '3',
            text: 'Filter düyməsinə basıram, amma nəticə gəlmir.',
            sender: 'user',
            time: '09:02',
            type: 'text',
        },
        {
            id: '4',
            text: 'Mesajınızı aldıq, araşdırırıq.',
            sender: 'operator',
            time: '09:05',
            type: 'text',
        },
        {
            id: '5',
            text: 'Thank you for work, see you!',
            sender: 'operator',
            time: '09:00',
            type: 'text',
        },
        {
            id: '6',
            text: 'Salam. Websaytda istifadəçilər filtrələnmir.',
            sender: 'user',
            time: '09:01',
            type: 'text',
        },
        {
            id: '7',
            text: 'Filter düyməsinə basıram, amma nəticə gəlmir.Filter düyməsinə basıram, amma nəticə gəlmir.Filter düyməsinə basıram, amma nəticə gəlmir.Filter düyməsinə basıram, amma nəticə gəlmir.',
            sender: 'user',
            time: '09:02',
            type: 'text',
        },
        {
            id: '8',
            text: 'Mesajınızı aldıq, araşdırırıq.',
            sender: 'operator',
            time: '09:05',
            type: 'text',
        },
    ];

    // ✅ initial messages
    useEffect(() => {
        setMessages(messagesData || []);
    }, [messagesData, selectedChat?.chatId]);

    useEffect(() => {
        if (!selectedChat) return;

        setMessages(MOCK_MESSAGES);
    }, [selectedChat?.chatId]);

    return (
        <div className={styles.chatArea}>
            {!selectedChat ? (
                <EmptyChat
                    onAddCategory={onAddCategory}
                    onRemoveCategory={onRemoveCategory}
                    selectedCategory={selectedCategory}
                />
            ) : (
                <>
                    <div className={styles.chatHeader}>
                        <S_Avatar
                            size="md"
                            online
                            bgColor="var(--background-selected, #E7EEFD)"
                            className={styles.customAvatar}
                        />
                        <div className={styles.chatHeaderInfo}>
                            <h4>{selectedChat.chatName}</h4>
                            <span>{selectedChat.subtext}</span>
                        </div>
                    </div>

                    <div className={styles.messagesContainer} ref={bottomRef}>
                        {messages.map((msg) => {
                            // ───────── separator ─────────
                            if (msg.type === 'separator') {
                                return (
                                    <div key={msg.id} className={styles.separator}>
                                        {msg.label}
                                    </div>
                                );
                            }

                            // ───────── text | image (sender var) ─────────
                            return (
                                <div
                                    key={msg.id}
                                    className={`${styles.messageRow} ${
                                        msg.sender === 'user' ? styles.right : styles.left
                                    }`}
                                >
                                    {msg.sender !== 'user' && (
                                        <div className={styles.avatarWrapper}>
                                            <S_Avatar size="md" online bgColor="#fff" />
                                        </div>
                                    )}

                                    <div className={styles.messageBubble}>
                                        {msg.type === 'text' && <p>{msg.text}</p>}

                                        {msg.type === 'image' && (
                                            <img src={msg.image} alt="chat-image" className={styles.imageMessage} />
                                        )}

                                        <span className={styles.messageTime}>
                                            <SeenIcon /> {msg.time}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}

            <div className={styles.inputWrapper}>
                <div className={styles.InputContainer}>
                    {uploadedFiles?.length > 0 && previewUrls?.length > 0 && (
                        <div className={styles.PreviewContainer}>
                            {uploadedFiles.map((path, i) => (
                                <div key={i} className={styles.previewItemWrapper}>
                                    <img src={previewUrls[i]} className={styles.previewitem} />
                                    <button onClick={() => handleDeleteFile(path)}>✕</button>
                                </div>
                            ))}
                        </div>
                    )}

                    <S_Input
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={sendOnEnter}
                        size="52"
                        placeholder="Mesajınızı yazın..."
                        leftIcon={<AttachmenIcon onClick={() => setMenuOpen(!menuOpen)} />}
                        rightIcon={<SendMessageIcon onClick={sendMessage} />}
                    />
                </div>

                <S_FileMenu
                    open={menuOpen}
                    onClose={() => setMenuOpen(false)}
                    onSelectExisting={() => setOpen(true)}
                    onSelectComputer={handleSelectComputer}
                />
            </div>
        </div>
    );
};

export default ChatArea;
