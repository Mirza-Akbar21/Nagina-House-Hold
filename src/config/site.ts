/**
 * Central Site Configuration for TOP ONE NAGINA
 * Contains brand metadata, contact info, and WhatsApp integration helpers.
 */

export const siteConfig = {
  name: 'TOP ONE NAGINA',
  tagline: 'Household Products & Everyday Essentials',
  slogan: 'For Those Who Ask Quality',
  description:
    'Explore quality household, kitchen, cleaning, and lifestyle essentials. Discover our complete product collection and contact us directly on WhatsApp for B2B and wholesale enquiries.',

  // WhatsApp Configuration (Dummy Placeholder - easily updated by client)
  whatsapp: {
    // Phone number in international format without '+' or spaces for wa.me API
    number: '923000000000',
    // Formatted display number
    displayNumber: '+92 (300) 000-0000',
    // Default general enquiry message
    defaultMessage:
      'Hello TOP ONE NAGINA, I am browsing your products and would like to enquire about placing an order.',
  },

  contact: {
    phone: '+92 (300) 000-0000',
    email: 'info@example.com',
    wholesaleEmail: 'wholesale@example.com',
  },

  social: {
    whatsapp: 'https://wa.me/923000000000',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
  },
};

/**
 * Generate a WhatsApp click-to-chat URL with an optional pre-filled message
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/**
 * Generate a product-specific WhatsApp enquiry URL
 */
export function getProductWhatsAppUrl(productName: string, itemNo?: string, packing?: string): string {
  let message = `Hello TOP ONE NAGINA, I am interested in ${productName}`;
  if (itemNo) message += ` (Item #${itemNo})`;
  if (packing) message += ` [Packing: ${packing}]`;
  message += `. Please share wholesale availability and how I can place an order.`;
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
