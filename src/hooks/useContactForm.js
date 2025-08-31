import { useState } from 'react';
import { sendContactForm } from '../api/contact';

export const useContactForm = () => {
  const [status, setStatus] = useState(null);

  const submitForm = async (formData) => {
    try {
      await sendContactForm(formData);
      setStatus('success');
    } catch (error) {
      console.error('Error sending contact form:', error);
      setStatus('error');
      throw error;
    }
  };

  return { status, submitForm };
};