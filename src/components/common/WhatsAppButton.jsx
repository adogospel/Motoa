import {
  MessageCircle,
} from "lucide-react";

import {
  createWhatsAppUrl,
} from "@/lib/utils";

import {
  siteConfig,
} from "@/config/site.config";

const WhatsAppButton = () => {
  const phone =
    siteConfig.whatsapp;

  if (!phone) {
    return null;
  }

  const message =
    "Bonjour MTTS, je souhaite obtenir des informations concernant vos services de transport, transit et dédouanement.";

  const href =
    createWhatsAppUrl(
      phone,
      message
    );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter MTTS sur WhatsApp"
      className="
        group
        fixed
        bottom-5
        right-5
        z-[70]
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        bg-[#25D366]
        text-white
        shadow-[0_15px_45px_rgba(0,0,0,.22)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:scale-105
        md:bottom-7
        md:right-7
        md:h-16
        md:w-16
      "
    >
      <MessageCircle
        size={28}
        strokeWidth={2}
      />

      <span
        className="
          pointer-events-none
          absolute
          right-[calc(100%+12px)]
          hidden
          whitespace-nowrap
          rounded-lg
          bg-mtts-navy-950
          px-3
          py-2
          text-xs
          font-bold
          text-white
          opacity-0
          shadow-xl
          transition-opacity
          duration-300
          group-hover:opacity-100
          md:block
        "
      >
        Parler à MTTS
      </span>
    </a>
  );
};

export default WhatsAppButton;