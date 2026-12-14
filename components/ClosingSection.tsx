'use client';

import { useState } from 'react';

const CONTACT_CATEGORIES = [
  'Order & Menu Enquiry',
  'Party & Event Catering',
  'Pop-up & Collaboration',
  'Feedback & Cravings',
] as const;

export function ClosingSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<string>(CONTACT_CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setCategory(CONTACT_CATEGORIES[0]);
    setMessage('');
  };

  return (
    <section className="closing" id="contact">
      <div className="doodle" aria-hidden="true">
        ♡
      </div>
      <div className="closing-inner">
        <div className="closing-copy">
          <span className="eyebrow">A LITTLE RITUAL. A LOT OF JOY.</span>
          <h2>
            Dip. Bite.
            <br />
            <em>Fall in love.</em>
          </h2>
          <p>
            Red chilli heat or a creamy little dip?
            <br />
            There’s no wrong way to momo.
          </p>
          <a className="button cream" href="#menu">
            Explore the menu
          </a>
        </div>

        <div className="closing-form">
          <div className="closing-form-stack">
            <form
              onSubmit={handleSubmit}
              className={submitted ? 'is-hidden' : undefined}
              aria-hidden={submitted}
            >
              <span className="eyebrow">SAY HELLO TO RIVERIT</span>
              <h3>Drop us a little note.</h3>
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  tabIndex={submitted ? -1 : undefined}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  tabIndex={submitted ? -1 : undefined}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="contact-category">Category</label>
                <select
                  id="contact-category"
                  name="category"
                  tabIndex={submitted ? -1 : undefined}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CONTACT_CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  tabIndex={submitted ? -1 : undefined}
                  placeholder="Cravings, events, or just saying hi..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="button"
                tabIndex={submitted ? -1 : undefined}
              >
                Send note
              </button>
              <p className="demo">Preview only. No messages are submitted yet.</p>
            </form>

            <div
              className={`contact-thanks${submitted ? ' is-visible' : ''}`}
              role="status"
              aria-live="polite"
              aria-hidden={!submitted}
            >
              <span className="eyebrow">QUERY RECEIVED</span>
              <h3>We’ve got your note.</h3>
              <p>
                We’ve received your query! In the meantime, why not grab some
                crispy, top-in-taste momos from Riverit’s kitchen?
              </p>
              <div className="thanks-actions">
                <a
                  href="#menu"
                  className="button"
                  tabIndex={submitted ? undefined : -1}
                >
                  Grab crispy momos
                </a>
                <button
                  type="button"
                  className="button-outline"
                  tabIndex={submitted ? undefined : -1}
                  onClick={() => setSubmitted(false)}
                >
                  Send another note
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
