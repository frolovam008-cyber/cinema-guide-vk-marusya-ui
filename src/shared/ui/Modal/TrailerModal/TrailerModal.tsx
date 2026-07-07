import { TrailerPlayer } from "../../../ui/Modal/TrailerModal/TrailerPlayer";
import { Button } from "../../Button/Button";
import { CrossIcon } from "../../icons";
import "./TrailerModal.scss";

type TrailerModalProps = {
  trailerUrl: string;
  movieTitle: string;
  onClose: () => void;
};

export const TrailerModal: React.FC<TrailerModalProps> = ({
  trailerUrl,
  movieTitle,
  onClose,
}) => {
  return (
    <div className="trailer-modal" onClick={onClose}>
      <div
        className="trailer-modal__content"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          icon={<CrossIcon />}
          className="btn--cross trailer-modal__close"
          onClick={onClose}
        />

        <TrailerPlayer url={trailerUrl} movieTitle={movieTitle} />
      </div>
    </div>
  );
};
