import { Box, Button, Modal } from '@mui/material';
import { Modalstyle } from '../../common/constants';
import './HelpModal.css';

export interface HelpModalProps {
    isOpen: boolean;
    hide: () => void;
    coinPrice: number;
}

export const HelpModal: React.FC<HelpModalProps> = ({
    isOpen,
    hide,
    coinPrice
}: HelpModalProps) => {
    return (
        <Modal open={isOpen} onClose={hide}>
            <Box sx={Modalstyle.Container} className="help_modal">
                <h2 className="help_text">Tips</h2>
                <h3 className="help_text">Each Token Costs: ${coinPrice}</h3>
                <h4 className="help_text">
                    - Use Ctrl+click and drag on the map to select the desired
                    map area
                </h4>
                <h4 className="help_text">
                    - Each time the map generation is called a token is deducted
                </h4>
            </Box>
        </Modal>
    );
};
