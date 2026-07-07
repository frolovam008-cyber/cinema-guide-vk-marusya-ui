import React from "react";
import { VkIcon } from "../../../../shared/ui/icons/VkIcon";
import { OkIcon } from "../../../../shared/ui/icons/OkIcon";
import { TelegramIcon } from "../../../../shared/ui/icons/TelegramIcon";
import { YoutubeIcon } from "../../../../shared/ui/icons/YoutubeIcon";
import type { IconProps } from "../../../../shared/ui/createIcon";
import "./Socials.scss";

type SocialItem = {
  href: string;
  label: string;
  Icon: React.FC<IconProps>;
};

const socials: SocialItem[] = [
  { href: "#", label: "Ссылка на ВК", Icon: VkIcon },
  { href: "#", label: "Ссылка на Одноклассники", Icon: OkIcon },
  { href: "#", label: "Ссылка на Телеграм", Icon: TelegramIcon },
  { href: "#", label: "Ссылка на YouTube", Icon: YoutubeIcon },
];

const Socials: React.FC = () => {
  return (
    <ul className="socials footer__socials">
      {socials.map(({ href, label, Icon }, index) => (
        <li key={index} className="socials__item">
          <a className="socials__link" href={href} aria-label={label}>
            <Icon className="socials__icon" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Socials;
