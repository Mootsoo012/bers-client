export const NEWSLETTER_COPY = {
  body: "Өглөө бүр Bers.mn-ийн шинэ мэдээг имэйлээр авахыг хүсвэл имэйл хаягаа үлдээнэ үү.",
  button: "Бүртгүүлэх",
  placeholder: "Имэйл хаяг",
  success:
    "Имэйл хаяг руу баталгаажуулах захидал илгээлээ. Бүртгэлийг дуусгахын тулд захидал дахь холбоос дээр дарна уу.",
  privacy:
    "Таны имэйл хаягийг зөвхөн өглөөний мэдээний тойм илгээхэд ашиглана. Хүссэн үедээ бүртгэлээс гарах боломжтой.",
  invalidEmail: "Имэйл хаяг буруу байна. Зөв хаягаа оруулна уу.",
  unavailable: "Бүртгэл түр ажиллахгүй байна. Дараа дахин оролдоно уу.",
  failed: "Бүртгэлийг илгээж чадсангүй. Дараа дахин оролдоно уу.",
  pending: "Илгээж байна",
  confirmed:
    "Бүртгэл амжилттай боллоо. Өглөө бүр Bers.mn-ийн шинэ мэдээний холбоосыг имэйлээр хүлээн авна.",
};

const NEWSLETTER_COPY_EN = {
  body: "Leave your email to get Bers.mn’s new stories each morning.",
  button: "Subscribe",
  placeholder: "Email address",
  success:
    "We sent a confirmation email. Open it and follow the link to finish signing up.",
  privacy:
    "We use your email only for the morning briefing. You can unsubscribe whenever you want.",
  invalidEmail: "That email doesn’t look right. Please check it.",
  unavailable: "Signup is temporarily unavailable. Please try again later.",
  failed: "We couldn’t send the signup. Please try again later.",
  pending: "Sending",
  confirmed: "You’re signed up. Each morning we’ll email links to new Bers.mn stories.",
};

export function newsletterCopy(lang = "mn") {
  return lang === "en" ? NEWSLETTER_COPY_EN : NEWSLETTER_COPY;
}

export function isValidEmail(value) {
  const email = String(value ?? "").trim();
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}
