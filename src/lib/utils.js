export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

export const formatPhoneForHref = (phone = "") => {
  return phone.replace(/[^\d+]/g, "");
};

export const formatWhatsAppNumber = (phone = "") => {
  return phone.replace(/\D/g, "");
};

export const createWhatsAppUrl = (
  phone,
  message = ""
) => {
  if (!phone) return null;

  const normalizedPhone =
    formatWhatsAppNumber(phone);

  const encodedMessage =
    encodeURIComponent(message);

  return `https://wa.me/${normalizedPhone}${
    encodedMessage
      ? `?text=${encodedMessage}`
      : ""
  }`;
};

export const clamp = (
  value,
  min,
  max
) => {
  return Math.min(
    Math.max(value, min),
    max
  );
};