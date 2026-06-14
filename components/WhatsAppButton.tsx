"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Bonjour FIBRONIQ, je souhaite des informations sur un projet. Pouvez-vous me recontacter ? Merci."
  );
  return (
    <a
      href={`https://wa.me/212661303305?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white rounded-full px-4 py-3 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 group"
      aria-label="Contacter FIBRONIQ sur WhatsApp"
    >
      <MessageCircle size={22} />
      <span className="text-sm font-semibold hidden sm:inline group-hover:inline">
        WhatsApp
      </span>
    </a>
  );
}
