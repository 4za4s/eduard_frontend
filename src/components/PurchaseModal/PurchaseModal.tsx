import { Box, Button, Modal, TextField } from '@mui/material';
import { Modalstyle } from '../../common/constants';
import { useState } from 'react';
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

    const totalPrice = Number(tokenNum) * Number(tokenPrice);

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
                <h4>
                    Purchasing {tokenNum} tokens would cost ${totalPrice}.
                </h4>
                <h4>Card Holder Name</h4>
                <TextField />
                <h4>Card Number</h4>
                <TextField />
                <h4>Expiry Date</h4>
                <TextField />
                <h4>CVV</h4>
                <TextField />
                <h6 />
                <Button variant="contained" onClick={hide}>
                    Purchase
                </Button>
            </Box>
        </Modal>
    );
};
