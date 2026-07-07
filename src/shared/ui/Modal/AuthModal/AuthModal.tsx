import React from "react";
import Modal from "../Modal/Modal";
import { AuthForm } from "../../../../components/Authorization/AuthForm/AuthForm";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <AuthForm onClose={onClose} />
    </Modal>
  );
};

export default AuthModal;
