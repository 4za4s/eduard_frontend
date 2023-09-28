import { Box, Button, Modal, TextField } from '@mui/material';
import { Modalstyle } from '../../common/constants';
import { useDispatch } from 'react-redux';
import { setKey } from '../../store/eduardSlice';
import { useState } from 'react';

export interface SettingModalProps {
    isOpen: boolean;
    hide: () => void;
    currentKey: string;
}

export const SettingModal: React.FC<SettingModalProps> = ({
    isOpen,
    hide,
    currentKey
}: SettingModalProps) => {
    const [oTkey, setOTKey] = useState(currentKey);
    const dispatch = useDispatch();

    const handleSave = async () => {
        dispatch(setKey(oTkey));
        await fetch('http://localhost:8000/setOTKey').then((response) => {
            if (response.ok) {
                hide();
            }
        });
    };

    return (
        <Modal open={isOpen} onClose={hide}>
            <Box sx={Modalstyle}>
                <h2>Configure your settings below</h2>
                <h3>Open Topography API Key</h3>
                <TextField
                    multiline
                    required
                    defaultValue={currentKey}
                    onChange={(event) => {
                        setOTKey(event.target.value);
                    }}
                />
                <p>
                    <a href="https://opentopography.org/" target="_blank">
                        OpenTopography
                    </a>
                </p>
                <h1></h1>
                <Button variant="contained" onClick={handleSave}>
                    Save Settings
                </Button>
            </Box>
        </Modal>
    );
};
