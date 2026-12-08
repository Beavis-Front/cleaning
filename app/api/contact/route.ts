import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { name, phone, message } = await req.json();

        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'api-key': process.env.BREVO_API_KEY as string, // Ваш API ключ из Brevo
            },
            body: JSON.stringify({
                sender: { email: 'domservice.md@gmail.com', name: 'dom-service.md' }, // Зарегистрируйте этот email в Brevo
                to: [{ email: 'domservice.md@gmail.com', name: 'Your Name' }], // Ваш email для получения сообщений
                subject: `Новое сообщение от ${name}`,
                htmlContent: `<p><strong>Имя:</strong> ${name}</p>
                      <p><strong>Телефон:</strong> ${phone}</p>
                      <p><strong>Сообщение:</strong><br>${message}</p>`,
            }),
        });

        if (!response.ok) {
            throw new Error(`Ошибка при отправке email: ${response.statusText}`);
        }

        return NextResponse.json({ message: 'Сообщение отправлено успешно' });
    } catch (error) {
        console.error('Ошибка при отправке email:', error);
        return NextResponse.json({ message: 'Ошибка при отправке сообщения' }, { status: 500 });
    }
}
