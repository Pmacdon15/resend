'use server'
import { Resend } from 'resend';

export async function sendEmail() {


    const resend = new Resend('re_MyXmrazh_9cjs77JKt89hz12h18Lsh1LW');

    try {
        resend.emails.send({
            from: 'thecrazyguy@resend.dev',
            to: 'pmacdonald15@gmail.com',
            subject: 'Hello World',
            html: '<p>Congrats on sending your <strong>first email Sent From app</strong>!</p>'
        });
    } catch (e) {
        console.error(e,"Error sending email")
    }
}