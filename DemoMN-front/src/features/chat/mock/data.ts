// // import AttachImage from '@/shared/images/chat-screenshot.png';

// import { ChatMessage, FileItem, ProblemCategory, SidebarMessage, TabItem } from '../types/types';

// // Badge status types
// export const TABS: TabItem[] = [
//     { key: 'all', label: 'Hamısı' },
//     { key: 'videos', label: 'Videolar' },
//     { key: 'images', label: 'Şəkillər' },
// ];

// // Mock files for chat attachments
// export const MOCK_FILES: FileItem[] = [
//     { id: 1, name: 'Temp_X.mov', type: 'video' },
//     { id: 2, name: 'Temp_Y.mov', type: 'video' },
//     { id: 3, name: 'Temp_X.jpg', type: 'image' },
//     { id: 4, name: 'Temp_Y.jpg', type: 'image' },
//     { id: 5, name: 'Temp_Z.jpg', type: 'image' },
// ];

// // Mock chat messages
// const STATUS_LIST = ['success', 'error', 'processing', 'default'] as const;

// export const messages: SidebarMessage[] = [
//     {
//         chatId: 'chat-0',
//         chatName: 'Operator',
//         name: 'Operator',
//         status: 'default',
//         subtext: 'Pozulmuş ödəniş',
//         date: '29 mar',
//     },

//     ...Array(25)
//         .fill(0)
//         .map((_, i) => ({
//             chatId: `chat-${i + 1}`,
//             chatName: `Rahim Abbasov ${i + 1}`,
//             name: `Rahim Abbasov`,
//             isReaded: i % 3 === 0 ? false : true,
//             status: STATUS_LIST[i % STATUS_LIST.length],
//             subtext: i % 2 === 0 ? 'Kart görünmür' : 'Ödəniş təstiqlənmir',
//             date: '29 mart',
//         })),
// ];

// export const mockMessages: ChatMessage[] = [
//     {
//         id: 1,
//         sender: 'operator',
//         text: 'Thank you for work, see you!',
//         time: '9:00',
//     },
//     {
//         id: 2,
//         sender: 'user',
//         replyTo: 'Thank you for work, see you!',
//         text: 'Salam. Websaytda istifadəçilər filtrələnmir. Filter düyməsinə basıram, amma nəticə gəlmir.',
//         time: '9:00',
//     },
//     {
//         id: 3,
//         sender: 'user',
//         type: 'image',
//         image: AttachImage,
//         time: '9:00',
//     },
//     {
//         id: 4,
//         type: 'separator',
//         label: 'Bu gün',
//     },
//     {
//         id: 5,
//         sender: 'operator',
//         text: 'Mesajınızı aldıq, araşdırırıq.',
//         time: '9:05',
//     },
//     {
//         id: 6,
//         sender: 'operator',
//         type: 'image',
//         image: AttachImage,
//         time: '9:06',
//     },
// ];

// // Mock problem categories
// export const problemCategories: ProblemCategory[] = [
//     { label: 'Ödəniş problemi', value: 'payment_issue' },
//     { label: 'Məzmun xətası', value: 'content_error' },
//     { label: 'Səhifə açılmır', value: 'page_not_found' },
//     { label: 'Giriş problemi', value: 'login_problem' },
//     { label: 'Məlumat saxlanmır', value: 'data_not_saving' },
//     { label: 'Bildiriş işləmir', value: 'notification_error' },
//     { label: 'İcazə xətası', value: 'permission_error' },
//     { label: 'Yavaş işləyir', value: 'performance_issue' },
//     { label: 'Mobil görünüş xətası', value: 'mobile_ui_issue' },
//     { label: 'Digər', value: 'other' },
// ];
