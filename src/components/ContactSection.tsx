import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [status, setStatus] = useState<{
    kind: 'success' | 'error';
    text: string;
    fallbackMailto?: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!trimmedName) nextErrors.name = 'Please enter your name.';
    if (!validEmail) nextErrors.email = 'Please enter a valid email address.';
    if (trimmedMsg.length < 10) nextErrors.message = 'Please enter a message (at least 10 characters).';

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        kind: 'error',
        text: 'Please fix the highlighted fields above before sending.'
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(`Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMsg}`);
    const fallbackMailto = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMsg,
          _subject: `Portfolio Inquiry from ${trimmedName}`,
          _template: 'table'
        })
      });

      const data = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;

      if (!response.ok || data?.success === false || data?.success === 'false') {
        throw new Error(data?.message || 'Unable to send right now.');
      }

      setName('');
      setEmail('');
      setMessage('');
      setStatus({
        kind: 'success',
        text: `Message sent directly to ${PROFILE.email}. Thank you for reaching out.`
      });
    } catch {
      setStatus({
        kind: 'error',
        text: `Direct delivery could not complete right now. You can send directly via your mail client or email ${PROFILE.email}.`,
        fallbackMailto
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-band section-band--tinted">
      <div className="container">
        <motion.div
          className="cta-surface"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact-grid">
            <div>
              <span className="mono-label">05 / Contact</span>
              <h2 className="section-title" style={{ marginTop: 10, marginBottom: 14 }}>
                Let's work <span className="serif-italic">together</span>
              </h2>
              <p className="section-subtitle">
                Available for full-stack software engineering internships and 2027 new-graduate roles. Send a message directly to my inbox with this form or use a channel below.
              </p>

              <div className="contact-cards">
                <div className="contact-item">
                  <div>
                    <span className="contact-label">Email</span>
                    <a className="contact-value" href={`mailto:${PROFILE.email}`}>
                      {PROFILE.email}
                    </a>
                  </div>
                  <button className="btn btn-ghost btn-sm" type="button" onClick={handleCopyEmail}>
                    {copied ? 'Copied' : 'Copy Email'}
                  </button>
                </div>
                <div className="contact-item">
                  <div>
                    <span className="contact-label">Phone</span>
                    <a className="contact-value" href={PROFILE.phoneHref}>
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <div className="contact-item">
                  <div>
                    <span className="contact-label">Location</span>
                    <span className="contact-value">{PROFILE.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid form-grid--two">
                  <div className="field-group">
                    <label className="field-label" htmlFor="senderName">Your Name</label>
                    <input
                      className="field-input"
                      id="senderName"
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      required
                      autoComplete="name"
                    />
                    {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
                  </div>
                  <div className="field-group">
                    <label className="field-label" htmlFor="senderEmail">Your Email</label>
                    <input
                      className="field-input"
                      id="senderEmail"
                      name="email"
                      type="email"
                      placeholder="email@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      required
                      autoComplete="email"
                    />
                    {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-grid" style={{ marginTop: 16 }}>
                  <div className="field-group">
                    <label className="field-label" htmlFor="senderMessage">Message</label>
                    <textarea
                      className="field-input"
                      id="senderMessage"
                      name="message"
                      rows={5}
                      placeholder="Role details, project scope, or interview timeline..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      required
                    />
                    {errors.message && <span className="field-error" role="alert">{errors.message}</span>}
                  </div>
                  {status && (
                    <div
                      className={`form-feedback ${
                        status.kind === 'success' ? 'form-feedback--success' : 'form-feedback--error'
                      }`}
                      role="status"
                      aria-live="polite"
                    >
                      <span>{status.text}</span>
                      {status.fallbackMailto && (
                        <div style={{ marginTop: 10 }}>
                          <a className="btn btn-outline btn-sm" href={status.fallbackMailto}>
                            Open in Email App
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                  <button className="btn btn-primary" type="submit" disabled={submitting}>
                    {submitting ? 'Sending Message...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
