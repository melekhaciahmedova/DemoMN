import React from 'react';

import { PlusIcon, ZoomInIcon } from '@/shared/icons';

import { S_Button } from '@/ui';
import PageHeader from '@/ui/page-header';

import ChatArea from './components/ChatArea/ChatArea';
import ChatSidebar from './components/ChatSidebar/ChatSidebar';
import { useChatCategory } from './hooks/useChatCategory';
import { useChatFeedback } from './hooks/useChatFeedback';
import { useChatFile } from './hooks/useChatFile';
import { useChatMessages } from './hooks/useChatMessages';
import { useChatZoom } from './hooks/useChatZoom';
import CategoryModal from './modals/CategoryModal';
import FeedbackModal from './modals/FeedbackModal';
// import FileModal from './modals/FileModal';
import styles from './style.module.css';

const ChatPage = () => {
    const {
        handleCancel,
        handleCatalogChange,
        handleSaveCategory,
        isCatalogOpen,
        selectedCategory,
        setIsCatalogOpen,
        handleRemoveCategory,
        tempCategory,
        getProblemCategories,
        categories,
    } = useChatCategory();
    const {
        comment,
        handleCancelFeedback,
        handleSubmit,
        hover,
        isFeedbackOpen,
        rating,
        setComment,
        setHover,
        setIsFeedbackOpen,
        setRating,
    } = useChatFeedback();
    const {
        activeTab,
        filteredFiles,
        menuOpen,
        onConfirm,
        onOpenChange,
        open,
        selectedFile,
        setActiveTab,
        setMenuOpen,
        setOpen,
        setSelectedFile,
    } = useChatFile();
    const { messagesData, inputText, setInputText } = useChatMessages();
    const { handleZoomClick } = useChatZoom();

    React.useEffect(() => {
        if (isCatalogOpen) getProblemCategories();
    }, [isCatalogOpen]);

    return (
        <>
            <PageHeader
                title="Mesajlar"
                rightSide={
                    <div className={styles.headerButtons}>
                        <S_Button onClick={() => setIsCatalogOpen(true)}>
                            <PlusIcon width={16} height={16} /> Müraciət et
                        </S_Button>
                        <S_Button onClick={() => setIsFeedbackOpen(true)}>Rəy bildir</S_Button>
                        <S_Button variant="primary" color="secondary" onClick={handleZoomClick}>
                            <ZoomInIcon width={14} height={14} />
                        </S_Button>
                    </div>
                }
            />

            <div className={styles.container}>
                <ChatSidebar />
                <ChatArea
                    messagesData={messagesData}
                    inputText={inputText}
                    setInputText={setInputText}
                    selectedCategory={selectedCategory}
                    onAddCategory={() => setIsCatalogOpen(true)}
                    onRemoveCategory={handleRemoveCategory}
                    menuOpen={menuOpen}
                    setMenuOpen={setMenuOpen}
                    setOpen={setOpen}
                />
            </div>

            {/* chat ucun kateqoriya secilmesi */}
            <CategoryModal
                isCatalogOpen={isCatalogOpen}
                setIsCatalogOpen={setIsCatalogOpen}
                problemCategories={categories}
                tempCategory={tempCategory}
                handleCatalogChange={handleCatalogChange}
                handleSaveCategory={handleSaveCategory}
                handleCancel={handleCancel}
            />

            {/* chat feedback modali */}
            <FeedbackModal
                rating={rating}
                hover={hover}
                comment={comment}
                isFeedbackOpen={isFeedbackOpen}
                handleCancelFeedback={handleCancelFeedback}
                handleSubmit={handleSubmit}
                setRating={setRating}
                setHover={setHover}
                setComment={setComment}
            />

            {/* fayl yukleme modali */}
            {/* <FileModal
                activeTab={activeTab}
                open={open}
                selectedFile={selectedFile}
                onConfirm={onConfirm}
                onOpenChange={onOpenChange}
                setActiveTab={setActiveTab}
                setSelectedFile={setSelectedFile}
                filteredFiles={filteredFiles}
            /> */}
        </>
    );
};

export default ChatPage;
