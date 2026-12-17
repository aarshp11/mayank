import React, { useState, useEffect } from 'react';
import { X, Mail, Copy, Check, ExternalLink } from 'lucide-react';
import { useStore, CONTACT_EMAIL } from '../context/StoreContext';

export const EnquiryModal: React.FC = () => {
  const { isEnquiryModalOpen, closeEnquiryModal, enquiryPrefill, selectedCountry } = useStore();

  const [name, setName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isEnquiryModalOpen) {
      setSubmitted(false);
      setCopied(false);
      if (enquiryPrefill?.notes) {
        setMessage(enquiryPrefill.notes);
      } else if (enquiryPrefill?.itemName) {
        const parts = [
          `Hello Crumb Club team,`,
          ``,
          `I would like to enquire about: ${enquiryPrefill.itemName}`,
          enquiryPrefill.size ? `Size: ${enquiryPrefill.size}` : '',
          enquiryPrefill.flavour ? `Flavour: ${enquiryPrefill.flavour}` : '',
          enquiryPrefill.customMessage ? `Piped Message: "${enquiryPrefill.customMessage}"` : '',
          enquiryPrefill.estimatedPrice ? `Listed Reference Price: ${enquiryPrefill.estimatedPrice}` : '',
        ].filter(Boolean);
        setMessage(parts.join('\n'));
      } else {
        setMessage('');
      }
    }
  }, [isEnquiryModalOpen, enquiryPrefill]);

  if (!isEnquiryModalOpen) return null;

  const subjectText = enquiryPrefill?.subject
    ? enquiryPrefill.subject
    : enquiryPrefill?.itemName
    ? `Catalogue Enquiry: ${enquiryPrefill.itemName}`
    : 'Crumb Club Cake Catalogue Enquiry';

  const compiledBody = [
    message || 'Hello, I would like to enquire about ordering from the Crumb Club catalogue.',
    '',
    '--- Contact & Event Details ---',
    name ? `Name: ${name}` : '',
    replyEmail ? `Email: ${replyEmail}` : '',
    phone ? `Phone / WhatsApp: ${phone}` : '',
    city ? `City / Area: ${city} (${selectedCountry.name})` : `Region: ${selectedCountry.name}`,
    eventDate ? `Celebration Date: ${eventDate}` : '',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subjectText
  )}&body=${encodeURIComponent(compiledBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${CONTACT_EMAIL}\nSubject: ${subjectText}\n\n${compiledBody}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={closeEnquiryModal}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF8F5] w-full max-w-xl rounded-t-3xl sm:rounded-3xl border border-[#EAE4DC] shadow-2xl flex flex-col max-h-[94vh] sm:max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#EAE4DC] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E93B81]">
              Direct Studio Contact
            </p>
            <h2
              id="enquiry-modal-title"
              className="font-display font-extrabold text-lg sm:text-xl text-[#1A1615] tracking-tight truncate"
            >
              Send a Cake Enquiry
            </h2>
          </div>

          <button
            type="button"
            onClick={closeEnquiryModal}
            aria-label="Close enquiry dialog"
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-neutral-100 text-neutral-600 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Direct Email Box */}
          <div className="bg-white rounded-2xl p-4 border border-[#EAE4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#7A7269] font-medium">
                Email us directly anytime
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm sm:text-base font-bold text-[#1A1615] hover:text-[#E93B81] transition-colors break-all"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-[#EAE4DC] bg-[#FAF8F5] hover:border-[#1A1615] text-xs font-semibold text-[#1A1615] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Item Summary if prefilled */}
          {enquiryPrefill?.itemName && (
            <div className="bg-white rounded-2xl p-4 border border-[#EAE4DC] space-y-1 text-xs">
              <p className="text-[#7A7269] font-semibold uppercase tracking-wider text-[11px]">
                Selected Catalogue Item
              </p>
              <p className="font-display font-bold text-sm text-[#1A1615]">
                {enquiryPrefill.itemName}
              </p>
              <p className="text-neutral-600">
                {[enquiryPrefill.size, enquiryPrefill.flavour, enquiryPrefill.estimatedPrice]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
          )}

          {submitted && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-xs text-emerald-900 space-y-1">
              <p className="font-bold">Opening your email app addressed to {CONTACT_EMAIL}</p>
              <p className="text-emerald-800">
                If your mail app did not open automatically, click "Copy Email" above and send directly to{' '}
                <strong>{CONTACT_EMAIL}</strong>.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Riya Sharma"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#EAE4DC] bg-white text-base sm:text-sm text-[#1A1615] focus:outline-none focus:border-[#E93B81]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  value={replyEmail}
                  onChange={(e) => setReplyEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#EAE4DC] bg-white text-base sm:text-sm text-[#1A1615] focus:outline-none focus:border-[#E93B81]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#EAE4DC] bg-white text-base sm:text-sm text-[#1A1615] focus:outline-none focus:border-[#E93B81]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  City / Neighbourhood
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bandra, Mumbai"
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#EAE4DC] bg-white text-base sm:text-sm text-[#1A1615] focus:outline-none focus:border-[#E93B81]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Celebration Date
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-[#EAE4DC] bg-white text-base sm:text-sm text-[#1A1615] focus:outline-none focus:border-[#E93B81]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-1">
                Cake Notes &amp; Customizations
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us the cake design, serving size, piped message, or dietary preferences..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4DC] bg-white text-base sm:text-sm text-[#1A1615] focus:outline-none focus:border-[#E93B81]"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#1A1615] hover:bg-[#E93B81] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Send Enquiry via Email</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="px-5 py-3.5 min-h-[48px] rounded-full border border-[#EAE4DC] bg-white hover:border-[#1A1615] text-xs font-bold text-[#1A1615] transition-colors cursor-pointer"
              >
                {copied ? 'Copied Details' : 'Copy Details'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
