import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import SectionHeader from '../ui/SectionHeader';
import ContactItem from '../ui/ContactItem';
import { contactDetails } from '../../data/contact';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'sending' | 'sent'
  const [infoRef, infoVisible] = useScrollReveal();
  const [formRef, formVisible] = useScrollReveal();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '22927b33-b2d1-48a8-91ee-b489f24e8622',
          to_email: 'srilakshmank26@gmail.com',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New message from ${formData.name} via Portfolio`,
        }),
      });

      const result = await response.json();
      console.log('Web3Forms Response:', result);

      if (result.success) {
        setSubmitState('sent');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitState('idle'), 3000);
      } else {
        setSubmitState('idle');
        console.error('Form error:', result.message);
        alert(`Failed to send message: ${result.message || 'Please check your email and try again.'}`);
      }
    } catch (error) {
      setSubmitState('idle');
      console.error('Network error:', error);
      alert('Network error. Please check your connection and try again.');
    }
  };

  return (
    <section id="contact" className="min-h-screen px-[60px] py-[60px] pb-10 relative flex flex-col max-lg:px-10 max-md:px-5 max-md:py-[30px]">
      <SectionHeader tag="contact" title="Get In Touch" accentWord="Touch" />

      <div className="grid grid-cols-2 gap-12 flex-1 content-start max-lg:grid-cols-1 max-lg:gap-8">
        {/* Contact Info */}
        <div
          ref={infoRef}
          className={`opacity-0 ${infoVisible ? 'animate-fade-in-left' : ''}`}
        >
          <p className="text-[15px] text-text-secondary leading-[1.8] mb-8">
            Have a project in mind or want to collaborate? Feel free to reach out. I'm
            always open to discussing new opportunities and ideas.
          </p>
          <div className="flex flex-col gap-3">
            {contactDetails.map((item) => (
              <ContactItem key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className={`bg-white/[0.03] border border-border-base rounded-[14px] p-8 opacity-0 ${formVisible ? 'animate-fade-in-right' : ''}`}
        >
          <div className="mb-5">
            <label
              htmlFor="nameInput"
              className="block text-xs font-semibold tracking-wide text-text-secondary mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="nameInput"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/30 border border-border-base rounded-lg text-text-primary font-body text-sm transition-all duration-200 outline-none placeholder:text-text-muted/70 focus:border-accent-cyan focus:shadow-[0_0_0_3px_rgba(0,212,255,0.08)]"
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="emailInput"
              className="block text-xs font-semibold tracking-wide text-text-secondary mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="emailInput"
              name="email"
              placeholder="your@email.com"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/30 border border-border-base rounded-lg text-text-primary font-body text-sm transition-all duration-200 outline-none placeholder:text-text-muted/70 focus:border-accent-cyan focus:shadow-[0_0_0_3px_rgba(0,212,255,0.08)]"
            />
          </div>
          <div className="mb-5">
            <label
              htmlFor="messageInput"
              className="block text-xs font-semibold tracking-wide text-text-secondary mb-2"
            >
              Message
            </label>
            <textarea
              id="messageInput"
              name="message"
              placeholder="Tell me about your project..."
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-black/30 border border-border-base rounded-lg text-text-primary font-body text-sm transition-all duration-200 outline-none resize-y min-h-[120px] placeholder:text-text-muted/70 focus:border-accent-cyan focus:shadow-[0_0_0_3px_rgba(0,212,255,0.08)]"
            />
          </div>

          <button
            type="submit"
            id="submitBtn"
            disabled={submitState !== 'idle'}
            className={`w-full py-3.5 px-6 border rounded-[10px] text-text-primary font-body text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer hover:-translate-y-px ${
              submitState === 'sent'
                ? 'bg-accent-green/15 border-accent-green/30'
                : 'bg-gradient-to-br from-accent-cyan/[0.12] to-accent-green/[0.08] border-accent-cyan/20 hover:from-accent-cyan/20 hover:to-accent-green/15 hover:border-accent-cyan/[0.35]'
            } ${submitState === 'sending' ? 'opacity-70' : ''}`}
          >
            {submitState === 'idle' && (
              <>
                <span>Send Message</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </>
            )}
            {submitState === 'sending' && (
              <>
                <span>Sending...</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </>
            )}
            {submitState === 'sent' && (
              <>
                <span>Message Sent!</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>

      <span className="font-mono text-[13px] text-text-muted/70 mt-auto pt-10">
        &lt;/contact&gt;
      </span>
    </section>
  );
}
