import { getWhatsAppLink } from "@/app/lib/constants";
import { FiMessageCircle } from "react-icons/fi";

export function ContactCTA() {
  const whatsappUrl = getWhatsAppLink("Olá, Ivan! Gostaria de saber mais sobre os serviços de educação internacional.");

  return (
    <section className="py-12 lg:py-16 bg-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-blue-100 p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-shrink-0 rounded-full bg-blue-50 p-6 text-[var(--primary)]">
              <FiMessageCircle className="w-12 h-12" aria-hidden="true" />
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Fale comigo
              </h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Tem dúvidas sobre intercâmbio, educação internacional ou vistos?
                Fale diretamente comigo pelo WhatsApp e vamos conversar sobre seus planos.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-8 py-4 text-lg font-medium text-white hover:bg-[var(--primary-dark)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              >
                <FiMessageCircle className="w-5 h-5" aria-hidden="true" />
                Fale comigo no WhatsApp
              </a>
              <p className="mt-3 text-sm text-gray-600">+55 19 98251-4713</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
