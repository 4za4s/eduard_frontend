import { Box, Button, Modal, TextField } from '@mui/material';
import { Modalstyle } from '../../common/constants';
import { useState } from 'react';
import { StripePayment } from '../StripeService';

export interface PurchaseModalProps {
    isOpen: boolean;
    hide: () => void;
    coinPrice: number;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({
    isOpen,
    hide,
    coinPrice
}: PurchaseModalProps) => {
    const [tokenNum, setTokenNum] = useState('0');

    const calculateTotalPrice = (num: string) => {
        return Number(num) * Number(coinPrice);
    };

    return (
        <Modal open={isOpen} onClose={hide}>
            <Box sx={Modalstyle.Container}>
                <h2>Purchase Tokens below</h2>
                <h3>Each Token Cost ${coinPrice}.</h3>
                <h1></h1>
                <h4>Select Number of tokens to purchase</h4>
                <TextField
                    required
                    onChange={(event) => {
                        setTokenNum(event.target.value);
                    }}
                />
                <h6 />
                <div>
                    <StripePayment
                        tokenNum={tokenNum}
                        calculateTotalPrice={calculateTotalPrice}
                    />
                </div>
            </Box>
        </Modal>
    );
};
