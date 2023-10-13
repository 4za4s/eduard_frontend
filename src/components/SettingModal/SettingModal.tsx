import { Box, Button, Modal, TextField } from '@mui/material';
import { Modalstyle } from '../../common/constants';
import { useDispatch, useSelector } from 'react-redux';
import { getEduard } from '../../store/eduardSlice';
import { setKey } from '../../store/eduardSlice';
import { useState } from 'react';
import { api } from '../../common/constants';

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
    const token = useSelector(getEduard).credential.token;
    const name = useSelector(getEduard).credential.Name;
    const dispatch = useDispatch();

    const handleSave = async () => {
        dispatch(setKey(oTkey));
        api('add_ot_token/' + oTkey, 'POST', token, {});
        hide();
    };

    return (
        <Modal open={isOpen} onClose={hide}>
            <Box sx={Modalstyle.Container}>
                <h2 style={{ textAlign: 'center' }}>Settings</h2>
                <p style={{ fontSize: 20 }}>
                    <b>Account:</b> {name}
                </p>
                <h3>Open Topography API Key</h3>
                <TextField
                    multiline
                    required
                    defaultValue={oTkey}
                    onChange={(event) => {
                        setOTKey(event.target.value);
                    }}
                />
                <p>
                    Apply for key here:{' '}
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
