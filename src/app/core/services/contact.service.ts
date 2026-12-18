import { Injectable } from '@angular/core';

const MAIL_ENDPOINT = '/send-mail.php';

/** What the contact form sends to the mail script. */
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  website: string;
}

/** Sends the contact form to the PHP script on the server. */
@Injectable({ providedIn: 'root' })
export class ContactService {
  /**
   * Posts the message as JSON to the mail script.
   * @param data The values of the contact form.
   * @returns True when the server confirmed that the mail was sent.
   */
  async send(data: ContactMessage): Promise<boolean> {
    try {
      const response = await fetch(MAIL_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { success?: boolean };
      return response.ok && result.success === true;
    } catch {
      return false;
    }
  }
}
