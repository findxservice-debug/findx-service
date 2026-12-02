// ============================================================================
// WhatsApp Click-to-Chat URL Utilities
// Format: https://wa.me/PHONE_NUMBER?text=ENCODED_MESSAGE
// ============================================================================

/**
 * Normalizes a Sri Lankan or international phone number string for `wa.me`:
 * - Removes all spaces, hyphens, parentheses, and non-digit characters.
 * - Converts local Sri Lankan numbers starting with `0` (e.g. `076 396 0436`)
 *   to international format (`94763960436`).
 */
export function formatWhatsAppNumber(rawNumber) {
  if (!rawNumber) return '';
  const digits = String(rawNumber).replace(/\D/g, '');
  if (!digits) return '';

  // Local Sri Lankan 10-digit format (07X XXX XXXX -> 947XXXXXXXX)
  if (digits.startsWith('0') && digits.length === 10) {
    return `94${digits.slice(1)}`;
  }

  return digits;
}

/**
 * Builds the pre-filled WhatsApp message containing the selected package info.
 */
export function buildPackageWhatsAppMessage(selectedPackage) {
  if (!selectedPackage) {
    return 'Hello FindX! I would like to inquire about your search packages. Please provide me with more details.';
  }

  return `Hello FindX! I am interested in purchasing ${selectedPackage.name}. The package price is ${selectedPackage.priceDisplay}. Please provide me with more details.`;
}

/**
 * Generates a complete WhatsApp click-to-chat URL with an encoded message.
 */
export function buildWhatsAppUrl(phoneNumber, message) {
  const normalizedPhone = formatWhatsAppNumber(phoneNumber);
  const encodedMessage = encodeURIComponent(message || '');
  return `https://wa.me/${normalizedPhone}?text=${encodedMessage}`;
}

/**
 * Builds the dedicated Package Details Page URL (opened in a new browser tab).
 */
export function buildPackageDetailsPageUrl(packageId) {
  const params = new URLSearchParams({
    view: 'package',
    id: packageId,
  });
  return `${window.location.pathname}?${params.toString()}`;
}
