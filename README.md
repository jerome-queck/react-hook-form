# Changing the field watched by useFormState

Run `npm install` and `npm run dev` with Node 22.

1. Leave the subscription set to Phone.
2. Type a value in Email.
3. Switch the subscription to Email without editing it again.

After step 3, the form should show “Unsaved changes” and enable Save.
With react-hook-form 7.94.0 it still shows “No changes” with Save disabled.
The button only illustrates the state. It does not send any data.
