import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { useForm, useFormState } from 'react-hook-form';

function App() {
  const { register, control } = useForm({
    defaultValues: { phone: '', email: '' },
  });
  const [name, setName] = useState('phone');
  const { isDirty } = useFormState({ control, name });

  return (
    <main>
      <h1>Contact details</h1>
      <p>Type in Email, then switch the subscription from Phone to Email.</p>
      <label>
        Email <input {...register('email')} />
      </label>
      <label>
        Subscription{' '}
        <select value={name} onChange={(event) => setName(event.target.value)}>
          <option value="phone">Phone</option>
          <option value="email">Email</option>
        </select>
      </label>
      <p><output>{isDirty ? 'Unsaved changes' : 'No changes'}</output></p>
      <button disabled={!isDirty}>Save</button>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
