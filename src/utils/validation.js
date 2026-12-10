const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  return EMAIL_REGEX.test(email.trim());
}

export function validateSurveyForm(formData) {
  const errors = {};

  if (!formData.name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!formData.email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!validateEmail(formData.email)) {
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  if (!formData.movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  return errors;
}
