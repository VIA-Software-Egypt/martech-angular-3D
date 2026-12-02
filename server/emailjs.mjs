import { projectStages, projectTypes } from './consultations.mjs';

const typeLabels = new Map(projectTypes);
const stageLabels = new Map(projectStages);
const credentials = {
  service_id: 'service_o485kk8',
  template_id: 'template_hls31d3',
  user_id: '1SW4GF-OnKyu2ZMyp',
  accessToken: 'dWfXjM687NffMNZZY4IOv',
};

export async function sendConsultationEmail(data) {
  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(8_000),
    body: JSON.stringify({
      ...credentials,
      template_params: {
        name: data.name,
        phone: data.phone,
        projectType: typeLabels.get(data.projectType),
        projectStage: stageLabels.get(data.projectStage),
        location: data.location,
        inquiry: data.inquiry ?? '',
      },
    }),
  });
  await response.body?.cancel().catch(() => {});
  if (!response.ok) {
    throw Object.assign(new Error('EmailJS rejected the request'), { code: `EMAILJS_HTTP_${response.status}` });
  }
}
