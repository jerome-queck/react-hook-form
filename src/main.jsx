import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { useForm } from "react-hook-form";

function App() {
  const [guest, setGuest] = useState(false);
  const finish = useRef(null);
  const {
    register,
    formState: { errors, isValid, isValidating },
  } = useForm({
    defaultValues: { username: "" },
    mode: "onChange",
  });

  return (
    <main>
      <label>
        Username
        <input
          {...register("username", {
            disabled: guest,
            validate: (value) =>
              !value ||
              new Promise((resolve) => {
                finish.current = resolve;
              }),
          })}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={guest}
          onChange={(event) => setGuest(event.target.checked)}
        />
        Check out as guest
      </label>
      <button onClick={() => finish.current?.("Username already taken")}>
        Finish username check
      </button>
      <p>{isValidating ? "Checking" : "Idle"}</p>
      <output>{isValid ? "Valid" : "Invalid"}</output>
      {errors.username && <p role="alert">{errors.username.message}</p>}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
