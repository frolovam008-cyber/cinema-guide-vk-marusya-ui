import React, { useEffect } from "react";
import { HeaderSearchInputSwiper } from "../../../../components/layout/Header/HeaderSearchInput/HeaderSearchInput";
import "./SearchModal.scss";
import { Button } from "../../Button/Button";
import { CrossIcon } from "../../icons/index";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  inputRef,
}) => {
  //  Фокус на инпут при открытии
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen, inputRef]);

  const handleClose = () => {
    onClose();
  };

  return (
    <div
      className={`search-modal-overlay ${isOpen ? "show" : ""}`} // 🔹 используем только show
      onClick={handleClose}
    >
      <div
        className="search-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          icon={<CrossIcon />}
          iconPosition="center"
          className="btn--cross search-modal-close"
          onClick={handleClose} // 🔹 заменили handleClose вместо onClose для анимации
        />
        <HeaderSearchInputSwiper inputRef={inputRef} onCloseModal={onClose} />
      </div>
    </div>
  );
};

export default SearchModal;
