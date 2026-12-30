# Username validation after switching to guest checkout

Run `npm install` and `npm run dev` with Node 22. The button resolves a local promise so the result is reproducible without a network request.

1. Wait for **Valid**. Enter a single letter in **Username**.
2. While the form says **Checking**, select **Check out as guest**. The username input becomes disabled.
3. Click **Finish username check**.

With React Hook Form 7.94.0 the form becomes **Invalid** and shows **Username already taken** for the disabled input. The result should apply only if the field is still active.

Reload and repeat without selecting guest checkout to see the expected error on the enabled input.
