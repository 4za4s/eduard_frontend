import { Login, Logout } from '../Google-OAuth';
import React, { FunctionComponent, useState, useEffect } from 'react';
import { gapi } from 'gapi-script';
import GoogleLogin from 'react-google-login';
import './Auth-Modal.css';

const GoogleClientId =
    '721080389797-d3rntcgpl29i3cbc5dej6ar5fa7kpkkm.apps.googleusercontent.com';

export const useModal = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const toggle = () => setIsOpen(!isOpen);
    return {
        isOpen,
        toggle
    };
};

export interface ModalProps {
    isOpen: boolean;
    hide: () => void;
}

export const AuthModal: FunctionComponent<ModalProps> = ({ isOpen, hide }) => {
    useEffect(() => {
        function start() {
            gapi.client.init({
                clientId: GoogleClientId,
                scope: 'email'
            });
        }

        gapi.load('client:auth2', start);
    });

    return (
        <div hidden={!isOpen}>
            <div className="modalBackground" onClick={hide} />
            <div className="wrapper">
                <div className="modalContainer">
                    <h3>Sign In</h3>
                    <Login />
                </div>
            </div>
        </div>
    );
};
