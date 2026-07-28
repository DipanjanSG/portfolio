'use client';

import { ChangeEvent, FormEvent as ReactFormEvent, useState } from 'react';
import { Send } from 'lucide-react';
import { profile } from '@/data/profile';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: ReactFormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(formData.subject || 'Portfolio inquiry');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open with the message ready to send.');
  };

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit}>
      <div className={styles.formGrid}>
        <label>
          <span>Name</span>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </label>
        <label>
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
        </label>
      </div>

      <label>
        <span>Subject</span>
        <input
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="What would you like to discuss?"
          required
        />
      </label>

      <label>
        <span>Message</span>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Share a few details about your project or question..."
          rows={6}
          required
        />
      </label>

      <button type="submit">
        <Send size={18} />
        Send email
      </button>

      {status ? <p className={styles.formStatus}>{status}</p> : null}
    </form>
  );
}
