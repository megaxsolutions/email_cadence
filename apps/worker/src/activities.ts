import { EmailResult } from './types';

export async function sendEmail(
  contactEmail: string,
  subject: string,
  body: string,
): Promise<EmailResult> {
  // Mock email sending - always succeeds
  console.log('📧 Sending email:');
  console.log(`   To: ${contactEmail}`);
  console.log(`   Subject: ${subject}`);
  console.log(`   Body: ${body}`);

  // Simulate some processing time
  await new Promise((resolve) => setTimeout(resolve, 100));

  const result: EmailResult = {
    success: true,
    messageId: `msg_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    timestamp: Date.now(),
  };

  console.log(`   ✅ Email sent successfully (${result.messageId})`);

  return result;
}
