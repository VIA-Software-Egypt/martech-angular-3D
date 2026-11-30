export const fieldNames = ['name', 'phone', 'projectType', 'projectStage', 'location'];

export const projectTypes = [
  ['villa', 'فيلا'],
  ['apartment', 'شقّة'],
  ['commercial', 'تجاري'],
  ['other', 'أخرى'],
];

export const projectStages = [
  ['design', 'التصميم'],
  ['construction', 'الإنشاء'],
  ['finishing', 'التشطيب'],
  ['completed', 'مكتمل'],
];

export function validateConsultation(values) {
  const data = {};
  const errors = {};

  for (const name of fieldNames) {
    const value = values?.[name];
    data[name] = typeof value === 'string' ? value.trim() : '';
  }

  if (!data.name || data.name.length > 100) {
    errors.name = 'اكتب اسمك الكامل، بحد أقصى 100 حرف.';
  }

  const phone = data.phone
    .replace(/[٠-٩]/g, (digit) => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
    .replace(/[۰-۹]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
    .replace(/[\s().-]/g, '');
  if (data.phone.length > 28 || !/^\+?[0-9]{7,15}$/.test(phone)) {
    errors.phone = 'اكتب رقم هاتف صحيح مع رمز الدولة.';
  }

  if (!projectTypes.some(([value]) => value === data.projectType)) {
    errors.projectType = 'اختر نوع المشروع.';
  }
  if (!projectStages.some(([value]) => value === data.projectStage)) {
    errors.projectStage = 'اختر مرحلة المشروع.';
  }
  if (!data.location || data.location.length > 120) {
    errors.location = 'اكتب المدينة أو المنطقة، بحد أقصى 120 حرفًا.';
  }

  if (values && Object.hasOwn(values, 'inquiry')) {
    const inquiry = values.inquiry;
    if (typeof inquiry !== 'string' || inquiry.length > 1500) {
      errors.inquiry = 'اكتب تفاصيل الطلب في 1500 حرف أو أقل.';
    } else {
      const detail = inquiry.trim();
      if (detail) data.inquiry = detail;
    }
  }

  return { data, errors };
}
