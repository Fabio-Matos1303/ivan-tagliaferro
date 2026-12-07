"use client";

import Link from "next/link";
import Image from "next/image";
import { FiMessageCircle } from "react-icons/fi";
import { Navigation } from "./Navigation";
import { getWhatsAppLink, siteConfig } from "@/app/lib/constants";

export function Header() {
  const whatsappUrl = getWhatsAppLink("Olá, Ivan! Gostaria de saber mais sobre os serviços de educação internacional.");

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/logo-azul-removebg-preview.png"
              alt={siteConfig.name}
              width={150}
              height={50}
              className="h-40 w-auto object-contain"
              priority
            />
          </Link>

          {/* Navigation */}
          <Navigation />

          {/* Contato pelo WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center space-x-2 bg-[#25D366] text-white px-3 py-2 rounded-full hover:bg-[#20BA5A] transition-colors group relative"
            title="Fale comigo no WhatsApp"
          >
            <FiMessageCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
            <div className="flex flex-col items-start">
              <span className="font-medium text-sm">Fale comigo</span>
              <div className="flex items-center gap-1">
                <span className="text-xs opacity-90">WhatsApp</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
}

