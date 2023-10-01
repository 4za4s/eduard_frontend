import { Box, Button, Modal, TextField } from '@mui/material';
import { Modalstyle } from '../../common/constants';
import { useState } from 'react';
import { StripePayment } from '../StripeService';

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
    const [tokenNum, setTokenNum] = useState('0');

    const calculateTotalPrice = (num: string) => {
        return Number(num) * Number(tokenPrice);
    };

    return (
        <Modal open={isOpen} onClose={hide}>
            <Box sx={Modalstyle}>
                <h2>Purchase Tokens below</h2>
                <h3>Each Token Cost ${tokenPrice}.</h3>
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
