// import { ImageIconn, VideoIcon } from '@/shared/icons';
// // import AttachImage from '@/shared/images/chat-screenshot.png';

// import { S_Button } from '@/ui';
// import Modal from '@/ui/dialog';

// import { TABS } from '../mock/data';
// import styles from '../style.module.css';

// interface FileItem {
//     id: number;
//     name: string;
//     type: 'image' | 'video';
// }

// interface Props {
//     open: boolean;
//     activeTab: string;
//     selectedFile: FileItem | null;
//     onConfirm: (file: File | null) => void;
//     onOpenChange: (open: boolean) => void;
//     setActiveTab: (tab: string) => void;
//     setSelectedFile: (file: FileItem) => void;
//     filteredFiles: any[];
// }

// const FileModal = ({
//     open,
//     activeTab,
//     selectedFile,
//     onConfirm,
//     onOpenChange,
//     filteredFiles,
//     setActiveTab,
//     setSelectedFile,
// }: Props) => {
//     return (
//         <Modal
//             title="Mövcud fayllardan yüklə"
//             open={open}
//             size="lg"
//             onOpenChange={onOpenChange}
//             footer={
//                 <div className={styles.footer}>
//                     <S_Button variant="outlined" color="primary" onClick={() => onOpenChange(false)}>
//                         Ləğv et
//                     </S_Button>
//                     <S_Button
//                         variant="primary"
//                         color="primary"
//                         disabled={!selectedFile}
//                         onClick={() => {
//                             onConfirm(selectedFile as any);
//                             onOpenChange(false);
//                         }}
//                     >
//                         Ok
//                     </S_Button>
//                 </div>
//             }
//         >
//             <div className={styles.tabHeader}>
//                 {TABS.map((tab) => (
//                     <button
//                         key={tab.key}
//                         className={`${styles.tabButton} ${activeTab === tab.key ? styles.activeTab : ''}`}
//                         onClick={() => setActiveTab(tab.key)}
//                     >
//                         {tab.label}
//                     </button>
//                 ))}
//             </div>

//             <div className={styles.fileGrid}>
//                 {filteredFiles.map((file) => (
//                     <div
//                         key={file.id}
//                         className={`${styles.fileCard} ${selectedFile?.id === file.id ? styles.selected : ''}`}
//                         onClick={() => setSelectedFile(file)}
//                     >
//                         <div className={styles.thumbnail}>
//                             {file.type === 'image' ? (
//                                 // <img src={AttachImage} alt={file.name} />
//                             ) : (
//                                 <div className={styles.videoThumb}>🎞️</div>
//                             )}
//                         </div>
//                         <div className={styles.fileInfo}>
//                             {file.type === 'image' ? <ImageIconn /> : <VideoIcon />}
//                             <span className={styles.fileName}>{file.name}</span>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </Modal>
//     );
// };

// export default FileModal;
