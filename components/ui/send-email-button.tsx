'use client'

import { sendEmail } from "../../actions/actions";

export default function SendEmailButton() {
    return (
        <button onClick={() => sendEmail()}>Send Email</button>
    );
}