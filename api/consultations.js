import { createConsultationHandler } from '../server/consultation-handler.mjs';
import { sendConsultationEmail } from '../server/emailjs.mjs';

export default createConsultationHandler(sendConsultationEmail);
