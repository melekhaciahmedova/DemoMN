import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router';

import { AttachmenIcon, SeenIcon, SendMessageIcon, XIcon, ZoomOutIcon } from '@/shared/icons';

import { S_Avatar, S_Input } from '@/ui';

import styles from './style.module.css';

interface Message {
    id: number;
    sender?: 'user' | 'operator';
    text?: string;
    image?: string;
    time?: string;
    type?: 'text' | 'image' | 'separator';
    label?: string;
}

// background: var(--chat-gradient-light, linear-gradient(148deg, #EDEEF0 8.78%, #D0D4DE 91.22%));

// background: var(--chat-gradient-dark, linear-gradient(148deg, #363D43 8.78%, #0D1117 91.22%));
const MiniChat = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [visible, setVisible] = useState(true);
    const [animateClass, setAnimateClass] = useState(styles.show);
    const [inputText, setInputText] = useState('');

    // 🗨️ Başlanğıc mesajlar
    const [messagesData, setMessagesData] = useState<Message[]>([
        { id: 1324, sender: 'operator', text: 'Salam! 1?', time: '9:00' },
        { id: 123125, type: 'separator', label: 'Bu gün' },
        { id: 254, sender: 'operator', text: 'Salam! 2', time: '9:00' },
        { id: 245, sender: 'user', text: 'Necesen, hardasan', time: '9:00' },
        {
            id: 32,
            sender: 'user',
            text: 'Salam. Saytda filter işləmirdi, indi düzəlib.',
            time: '9:05',
        },
        { id: 421111, sender: 'operator', text: 'Əla! Başqa sualınız varmı? 5', time: '9:07' },
    ]);

    // 👀 Görünmə vəziyyəti
    useEffect(() => {
        const savedState = sessionStorage.getItem('miniChatVisible');
        const isVisible = savedState === null || savedState === 'true';
        setVisible(isVisible);
        setAnimateClass(isVisible ? styles.show : styles.hide);
    }, []);

    // 🌍 Chat səhifəsinə keçid zamanı gizlət
    useEffect(() => {
        if (location.pathname === '/chat') {
            setAnimateClass(styles.hide);
            setTimeout(() => setVisible(false), 350);
        } else {
            const saved = sessionStorage.getItem('miniChatVisible');
            if (saved === null || saved === 'true') {
                setVisible(true);
                setTimeout(() => setAnimateClass(styles.show), 10);
            }
        }
    }, [location.pathname]);

    // 🔘 Bağla
    const handleClose = () => {
        setAnimateClass(styles.hide);
        sessionStorage.setItem('miniChatVisible', 'false');
        setTimeout(() => setVisible(false), 350);
    };

    // 🔼 Böyüt (full chat-ə keç)
    const handleExpand = () => {
        setAnimateClass(styles.hide);
        setTimeout(() => navigate('/chat'), 350);
    };

    // 💬 Mesaj göndər
    const handleSendMessage = () => {
        if (!inputText.trim()) return;

        const newMsg: Message = {
            id: Date.now(),
            sender: 'user',
            text: inputText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'text',
        };

        setMessagesData((prev) => [...prev, newMsg]);
        setInputText('');

        // Operator cavabı simulyasiya
        setTimeout(() => {
            const reply: Message = {
                id: Date.now() + 1,
                sender: 'operator',
                text: 'Mesajınızı aldıq, tezliklə cavab veriləcək ✅',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessagesData((prev) => [...prev, reply]);
        }, 800);
    };

    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollTo({
                top: messagesEndRef.current.scrollHeight,
                behavior: 'smooth',
            });
        }
    }, [messagesData]);

    if (!visible) return null;

    return createPortal(
        <div className={`${styles.miniChatWrapper} ${animateClass}`}>
            <div className={styles.miniChat}>
                {/* Header */}
                <div className={styles.miniChatHeader}>
                    <span>Çat</span>
                </div>

                {/* Body */}
                <div className={styles.miniChatBody}>
                    {messagesData.length === 0 ? (
                        <div className={styles.emptyMini}>
                            <p>Hələ mesaj yoxdur</p>
                        </div>
                    ) : (
                        <div ref={messagesEndRef} className={styles.messagesContainerMini}>
                            <div className={styles.chatHeader}>
                                <S_Avatar size="md" online={true} className={styles.customAvatar} />
                                <div className={styles.chatHeaderInfo}>
                                    <span>Rahim Abbasov</span>
                                    <h4>İstifadəçilər filtrələnmir</h4>
                                </div>
                            </div>
                            {messagesData.map((msg) => {
                                if (msg.type === 'separator') {
                                    return (
                                        <div key={msg.id} className={styles.dateSeparatorMini}>
                                            <span>{msg.label}</span>
                                        </div>
                                    );
                                }

                                return (
                                    <div
                                        key={msg.id}
                                        className={`${styles.messageRowMini} ${
                                            msg.sender === 'user' ? styles.right : styles.left
                                        }`}
                                    >
                                        {msg.sender !== 'user' && (
                                            <div className={styles.avatarMini}>
                                                <S_Avatar size="sm" online className={styles.userAvatar} />
                                            </div>
                                        )}
                                        <div
                                            className={`${styles.messageContentMini}  ${
                                                msg.sender === 'user' ? styles.right : styles.left
                                            }`}
                                        >
                                            <div className={styles.messageBubbleMini}>
                                                {msg.type === 'image' ? (
                                                    <img src={msg.image} alt="img" className={styles.imageMini} />
                                                ) : (
                                                    <p>{msg.text}</p>
                                                )}
                                                <span
                                                    className={`${styles.messageTimeMini} ${
                                                        msg.sender === 'user' ? styles.timeRight : styles.timeLeft
                                                    }`}
                                                >
                                                    <SeenIcon /> {msg.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {/* Input hissə */}
                    <div className={styles.inputWrapperMini}>
                        <S_Input
                            type="text"
                            placeholder="Mesajınızı yazın..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            rightIcon={
                                <SendMessageIcon
                                    width={16}
                                    height={16}
                                    color="var(--content-brand)"
                                    onClick={handleSendMessage}
                                />
                            }
                            leftIcon={<AttachmenIcon width={16} height={16} color="var(--content-brand)" />}
                        />
                    </div>
                </div>
            </div>

            {/* Yan düymələr */}
            <div className={styles.sideButtons}>
                <button onClick={handleClose}>
                    <XIcon width={12} height={12} />
                </button>
                <button onClick={handleExpand}>
                    <ZoomOutIcon width={22} height={22} />
                </button>
            </div>
        </div>,
        document.body
    );
};

export default MiniChat;
