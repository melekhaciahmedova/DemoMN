import { useState } from 'react';

export const useChatMessages = () => {
    const [messagesData, setMessagesData] = useState<any[]>([]);
    const [inputText, setInputText] = useState('');

    const handleSendMessage = () => {
        if (!inputText.trim()) return;

        // istifadəçi mesajını əlavə et
        const newMessage = {
            sender: 'user',
            text: inputText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessagesData((prev) => [...prev, newMessage]);
        setInputText('');

        // operator cavabını simulyasiya et
        setTimeout(() => {
            const reply: Record<string, any> = {
                sender: 'operator',
                text: 'Mesajınızı aldıq, tezliklə cavab veriləcək.',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessagesData((prev) => [...prev, reply]);
        }, 800);
    };

    return {
        messagesData,
        inputText,
        setInputText,
        handleSendMessage,
    };
};
