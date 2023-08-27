import { Box, Button, Modal } from '@mui/material';
import { Modalstyle } from '../../common/constants';
export interface PurchaseModalProps {
    isOpen: boolean;
    hide: () => void;
    tokenPrice: number;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({
    isOpen,
    hide,
    tokenPrice
}: PurchaseModalProps) => {
    return (
        <Modal open={isOpen} onClose={hide}>
            <Box sx={Modalstyle}>
                <h2>Purchase Tokens below</h2>
                <h3>Each Token Cost ${tokenPrice}.</h3>
                <h1></h1>
                <Button variant="contained" onClick={() => {}}>
                    Purchase
                </Button>
            </Box>
        </Modal>
    );
};
