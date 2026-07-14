import emailjs from "@emailjs/browser";

interface SendEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendEmail(params: SendEmailParams): Promise<{ success: boolean; message: string }> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.warn(
      "EmailJS keys are missing in environment variables. Falling back to mock email submission."
    );
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return {
      success: true,
      message: "Mock submission successful! Configure EmailJS environment variables to send real emails."
    };
  }

  try {
    const templateParams = {
      from_name: params.name,
      reply_to: params.email,
      subject: params.subject,
      message: params.message,
    };

    const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);

    if (response.status === 200) {
      return { success: true, message: "Your message has been sent successfully!" };
    } else {
      return { success: false, message: `Failed to send email: ${response.text}` };
    }
  } catch (error) {
    console.error("EmailJS Error:", error);
    const errText = error && typeof error === "object" && "text" in error ? (error as { text: string }).text : "";
    return {
      success: false,
      message: errText || "An unexpected error occurred while sending your message. Please try again."
    };
  }
}
