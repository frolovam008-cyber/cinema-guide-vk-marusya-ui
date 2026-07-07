import { useState, useRef } from "react";
import { Button } from "../../../../shared/ui/Button/Button";
import { LensIcon } from "../../../../shared/ui/icons";
import SearchModal from "../../../../shared/ui/Modal/SearchModal/SearchModal";
import "./HeaderSearch.scss";

export const HeaderSearch: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleOpen = () => {
    setIsOpen(true);

    // mobile-safe focus
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <div className="header-search-btn">
        <Button
          icon={<LensIcon />}
          iconPosition="center"
          className="btn--lens-header"
          onClick={handleOpen}
        />
      </div>

      <SearchModal isOpen={isOpen} onClose={handleClose} inputRef={inputRef} />
    </>
  );
};
