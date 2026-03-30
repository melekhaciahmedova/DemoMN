import { S_Button } from '@/ui';
import Catalog from '@/ui/catalog';
import Modal from '@/ui/dialog';

interface Props {
    handleCatalogChange: (v: any) => void;
    handleCancel: () => void;
    handleSaveCategory: () => void;
    isCatalogOpen: boolean;
    problemCategories: any[];
    tempCategory: any;
    setIsCatalogOpen: (v: boolean) => void;
}

const CategoryModal = ({
    handleCancel,
    handleCatalogChange,
    handleSaveCategory,
    isCatalogOpen,
    problemCategories,
    tempCategory,
    setIsCatalogOpen,
}: Props) => {
    return (
        <Modal
            title="Kateqoriya seç"
            open={isCatalogOpen}
            size="xs"
            onOpenChange={setIsCatalogOpen}
            footer={
                <div
                    style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: 8,
                    }}
                >
                    <S_Button tabIndex={1} type="button" variant="primary" color="secondary" onClick={handleCancel}>
                        Ləğv et
                    </S_Button>
                    <S_Button
                        tabIndex={2}
                        type="button"
                        variant="primary"
                        color="primary"
                        onClick={handleSaveCategory}
                        disabled={!tempCategory}
                    >
                        Yadda saxla
                    </S_Button>
                </div>
            }
        >
            <Catalog
                items={problemCategories}
                getLabel={(i) => i.label}
                getRowId={(i) => i.value}
                value={tempCategory ? [tempCategory] : []}
                onChange={handleCatalogChange}
                multiple={false}
                enableModal={false}
                sizePreset="md-lg"
                label="Problem kateqoriyası"
                totalItemCount={problemCategories.length}
            />
        </Modal>
    );
};

export default CategoryModal;
