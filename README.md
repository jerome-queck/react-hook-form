# A required message on a disabled field

Run `npm install` and `npm run dev` using Node 22.

1. Wait for the form to show **Valid**.
2. Click **Clear company**. The form becomes invalid.
3. Within two seconds, check **Personal account**.

The company input is now disabled and the form is valid again. With React Hook Form 7.94.0 the message **Enter a company** still appears after the delay.

Reload and repeat without checking the box to see the normal delayed message. No form data is sent anywhere.
