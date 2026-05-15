// Karamel Vine — contact details
// TODO: Replace WHATSAPP_NUMBER with the real line.
// Format: international, digits only, no + or spaces (e.g. Nigeria: 23480XXXXXXXX).
export const WHATSAPP_NUMBER = '2347062566640';

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Karamel Vine! I'd like to order — can you share what's available today?";

export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
