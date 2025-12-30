
// lib/utils/whatsapp.ts
export function generateWhatsAppLink(
  phoneNumber: string,
  propertyName: string
): string {
  const message = `Halo, saya tertarik dengan properti "${propertyName}" yang saya lihat di PenginapanTerUpdate. Bisa minta informasi lebih detail?`;
  
  const encodedMessage = encodeURIComponent(message);
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}