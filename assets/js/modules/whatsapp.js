/* WhatsApp chat links to the company number, with an optional pre-filled message. */

import { L } from "../i18n.js";

export const WHATSAPP_NUMBER = "966559354781";

export const whatsappLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

/** Chat link that already names the product the visitor is asking about. */
export const productEnquiryLink = (product) =>
  whatsappLink(
    L(
      `السلام عليكم، أرغب في الاستفسار عن: ${product.name}`,
      `Hello, I'd like to ask about: ${product.name}`
    )
  );
