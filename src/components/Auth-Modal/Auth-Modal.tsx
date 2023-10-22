import { Login } from '../Google-OAuth';
import { useEffect } from 'react';
import { gapi } from 'gapi-script';
import { Box, Modal } from '@mui/material';
import { GoogleClientId, Modalstyle } from '../../common/constants';
import { ModalProps } from '../../common/types';

export const AuthModal: React.FC<ModalProps> = ({
    isOpen,
    hide
}: ModalProps) => {
    useEffect(() => {
        function start() {
            gapi.auth2.getAuthInstance({
                client_id: GoogleClientId,
                scope: 'email'
            });
        }

        gapi.load('client:auth2', start);
    }, [GoogleClientId]);

    return (
        <Modal open={isOpen} onClose={hide}>
            <Box sx={Modalstyle.Container}>
                <div style={{ textAlign: 'center' }}>
                    <h2>Login using one of the methods below</h2>
                    <Login />
                </div>
            </Box>
        </Modal>
    );
};
