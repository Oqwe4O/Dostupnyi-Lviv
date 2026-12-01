import { Injectable, Logger } from '@nestjs/common';

const MAIL_TO = 'dostupnyi.lviv@proton.me';
const MAIL_FROM = 'Доступний Львів <onboarding@resend.dev>';

type NewExample = {
    id: number;
    title: string;
    address: string;
    description: string;
    category: string;
    photoUrl: string;
};

function escapeHtml(text: string) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

@Injectable()
export class MailService {
    private readonly logger = new Logger(MailService.name);

    async notifyNewExample(example: NewExample) {
        const apiKey = process.env.RESEND_API_KEY;

        if (!apiKey) {
            return;
        }

        const domain = process.env.VERCEL_PROJECT_URL;
        const siteUrl = domain ? `https://${domain}` : 'http://localhost:5173';
        const link = `${siteUrl}/admin/examples/${example.id}`;

        const description = example.description
            ? `<p style="margin: 0 0 4px;"><b>Опис:</b></p>
                <p style="margin: 0 0 16px;">${escapeHtml(example.description).replace(/\n/g, '<br>')}</p>`
            : '';

        const html = `
            <div style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.5; color: #222222;">
                <p style="margin: 0 0 4px; color: #7f1716; font-weight: bold;">Нова заявка на сайті</p>
                <h2 style="margin: 0 0 16px;">${escapeHtml(example.title)}</h2>

                <p style="margin: 0;"><b>Категорія:</b> ${escapeHtml(example.category)}</p>
                <p style="margin: 0 0 16px;"><b>Адреса:</b> ${escapeHtml(example.address)}</p>

                ${description}

                <p style="margin: 0;">
                    <a href="${link}" style="color: #7f1716;">Відкрити в адмінці</a>
                    &nbsp;·&nbsp;
                    <a href="${escapeHtml(example.photoUrl)}" style="color: #7f1716;">Переглянути фото</a>
                </p>
            </div>
        `;

        try {
            const response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    from: MAIL_FROM,
                    to: MAIL_TO,
                    subject: `Нова заявка: ${example.title}`,
                    html,
                }),
            });

            if (!response.ok) {
                this.logger.error(`Resend ${response.status}: ${await response.text()}`);
            }
        } catch (error) {
            this.logger.error(`Лист не надіслано: ${error}`);
        }
    }
}
