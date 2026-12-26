export const SITE_CONFIG = {
  name: "Ayurved",
  baseUrl: "https://shreebaidyanath.in", // Final domain yahan update karna
  phoneDisplay: "+91 94735 21779",
  phoneRaw: "9473521779",
  secondaryPhoneDisplay: "+91 93363 25001",
  secondaryPhoneRaw: "9336325001",
  whatsappNumber: "919473521779",
  address: {
    street: "Nevada, Sunderpur, BHU-BLW Road",
    city: "Varanasi",
    state: "Uttar Pradesh",
    country: "India",
    full: "Nevada, Sunderpur, BHU-BLW Road, Varanasi, Uttar Pradesh, India",
  },
};

export function getWhatsAppEnquiryUrl(
  productName: string,
  price: number,
  packSize?: string
) {
  const message = `Namaste! I am interested in ordering *${productName}*${
    packSize ? ` (${packSize})` : ""
  } priced at ₹${price}. Please share availability and delivery details.`;

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function getCallUrl(rawNumber: string = SITE_CONFIG.phoneRaw) {
  return `tel:+91${rawNumber}`;
}