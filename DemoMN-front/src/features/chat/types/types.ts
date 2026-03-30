/* ============================== MESSAGE LIST ============================== */

export type MessageStatus = 'success' | 'error' | 'processing' | 'default';

export interface SidebarMessage {
    name: string;
    status: MessageStatus;
    subtext: string;
    date: string;
    isReaded?: boolean;
    chatId: string;
    chatName: string;
}

/* ============================ PROBLEM CATEGORIES ========================= */

export interface ProblemCategory {
    label: string;
    value: string;
}

/* ================================= TABS ================================= */

export type TabKey = 'all' | 'videos' | 'images';

export interface TabItem {
    key: TabKey;
    label: string;
}

/* =============================== FILES =================================== */

export type FileType = 'image' | 'video' | any;

export interface FileItem {
    id: string;
    name: string;
    type: FileType;
}

/* =============================== CHAT =================================== */

export type SenderType = 'user' | 'operator';

interface BaseChatMessage {
    id: string;
    time?: string;
    replyTo?: string;
}

export interface TextMessage extends BaseChatMessage {
    sender: SenderType;
    text: string;
    type: 'text';
}

export interface ImageMessage extends BaseChatMessage {
    sender: SenderType;
    type: 'image';
    image: string;
}

export interface SeparatorMessage {
    id: string;
    type: 'separator';
    label: string;
}

export type ChatMessage = TextMessage | ImageMessage | SeparatorMessage;

// useChatFile - file interface
export interface ChatUploadFileInterface {
    is_dir: boolean;
    modified_utc: string;
    name: string;
    path: string;
    size: number;
}
