import type { EstimateFormData } from './types';

export async function dispatchEstimateEmail(data: EstimateFormData): Promise<{ success: boolean; error?: string }> {
  const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  const toEmail = import.meta.env.ESTIMATE_TO_EMAIL || process.env.ESTIMATE_TO_EMAIL;
  const fromEmail = import.meta.env.RESEND_FROM_EMAIL || process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return { success: false, error: 'Email configuration is incomplete.' };
  }

  const formattedServices = data.services.join(', ');
  const emailBody = `
New Estimate Request Received:

Full Name: ${data.fullName}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Property Type: ${data.propertyType || 'Not specified'}
Area/Neighborhood: ${data.areaNeighborhood || 'Not specified'}
Services Requested: ${formattedServices}
Timeline: ${data.timeline || 'Not specified'}

Project Details:
${data.projectDescription || 'No additional details provided.'}

---------------------------------------------------
Submission Source: Apex Landscape Demonstration Site
  `.trim();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: 'New Estimate Request (Apex Landscape Demonstration)',
        text: emailBody
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      const errorText = await response.text();
      return { success: false, error: `Resend API Error: ${response.status} - ${errorText}` };
    }

    return { success: true };
  } catch (err: any) {
    if (err.name === 'AbortError') {
      return { success: false, error: 'Request timed out waiting for email provider.' };
    }
    return { success: false, error: err.message || 'Unknown network error' };
  } finally {
    clearTimeout(timeoutId);
  }
}
