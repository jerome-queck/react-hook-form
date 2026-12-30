import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { useForm } from "react-hook-form";

function App() {
  const [skip, setSkip] = useState(false);
  const {
    register,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: { company: "Acme" },
    mode: "onChange",
    delayError: 2000,
  });

  return (
    <main>
      <label>
        Company
        <input
          {...register("company", {
            required: "Enter a company",
            disabled: skip,
          })}
        />
      </label>
      <button
        onClick={() =>
          setValue("company", "", { shouldValidate: true, delayError: true })
        }
      >
        Clear company
      </button>
      <label>
        <input
          type="checkbox"
          checked={skip}
          onChange={(e) => setSkip(e.target.checked)}
        />
        Personal account
      </label>
      <output>{isValid ? "Valid" : "Invalid"}</output>
      {errors.company && <p role="alert">{errors.company.message}</p>}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
