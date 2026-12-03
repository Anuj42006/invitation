import React, { useState } from 'react';
import { Send, Mail, Share2, Copy, Check, AlertCircle } from 'lucide-react';
import weddingData from '../../data/weddingData';
import SectionHeading from '../common/SectionHeading';
import SectionReveal from '../common/SectionReveal';
import OrnamentalDivider from '../common/OrnamentalDivider';
import { RoyalScallopButton } from '../common/HeritageMotifs';

/**
 * RSVP & WhatsApp Invitation Sharing section.
 * Validates inputs, supports WhatsApp or Email submission with full transparency
 * (no backend database), and generates a prefilled WhatsApp sharing URL.
 */
export function RSVPSection() {
  const { rsvpSection, couple, wedding, meta } = weddingData;
  const maxGuests = rsvpSection?.maxGuests || 10;

  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState('attending');
  const [attendeeCount, setAttendeeCount] = useState('2');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState('whatsapp'); // 'whatsapp' | 'email'
  const [errors, setErrors] = useState({});
  const [preparedLink, setPreparedLink] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!rsvpSection) return null;

  const coupleNames = `${couple.bride.firstName} & ${couple.groom.firstName}`;
  const shareUrl =
    meta.publishedUrl ||
    (typeof window !== 'undefined' ? window.location.href : '');

  const cleanedWhatsappNumber = (rsvpSection.whatsappNumber || '').replace(/[^\d]/g, '');

  const buildShareHref = () => {
    const shareText = [
      `Shree Ganeshaya Namah`,
      `You are warmly invited to the wedding celebrations of ${coupleNames}!`,
      `Date: ${wedding.displayDate}`,
      `Venue: ${wedding.venueName}, ${wedding.city}`,
      shareUrl ? `Invitation: ${shareUrl}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      nextErrors.guestName = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.guestName = 'Please enter at least 2 characters.';
    }

    if (attendance === 'attending') {
      const parsedCount = Number(attendeeCount);
      if (
        !attendeeCount ||
        !Number.isInteger(parsedCount) ||
        parsedCount < 1 ||
        parsedCount > maxGuests
      ) {
        nextErrors.attendeeCount = `Please enter between 1 and ${maxGuests} attendees.`;
      }
    }

    if (channel === 'whatsapp' && !cleanedWhatsappNumber) {
      nextErrors.channel =
        'Host WhatsApp number is not configured in weddingData.js. Please choose Email.';
    }
    if (channel === 'email' && !rsvpSection.rsvpEmail) {
      nextErrors.channel =
        'Host RSVP email is not configured in weddingData.js. Please choose WhatsApp.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setPreparedLink(null);
      return;
    }

    const trimmedName = guestName.trim();
    const statusLine =
      attendance === 'attending'
        ? `Joyfully Accepting (${attendeeCount} ${Number(attendeeCount) === 1 ? 'Guest' : 'Guests'})`
        : 'Regretfully Unable to Attend';

    const bodyLines = [
      `RSVP — ${coupleNames} Wedding (${wedding.displayDate})`,
      `Guest Name: ${trimmedName}`,
      `Response: ${statusLine}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ].filter(Boolean);

    const formattedText = bodyLines.join('\n');

    if (channel === 'whatsapp') {
      const url = `https://wa.me/${cleanedWhatsappNumber}?text=${encodeURIComponent(
        formattedText
      )}`;
      setPreparedLink({ channel: 'whatsapp', url, guestName: trimmedName });
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      const subject = `Wedding RSVP: ${trimmedName} — ${coupleNames}`;
      const url = `mailto:${encodeURIComponent(
        rsvpSection.rsvpEmail
      )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedText)}`;
      setPreparedLink({ channel: 'email', url, guestName: trimmedName });
      window.location.href = url;
    }
  };

  const handleCopyShareUrl = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <section
      id="rsvp"
      aria-label="RSVP and WhatsApp Sharing"
      className="relative parchment-surface py-14 sm:py-20 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow={rsvpSection.eyebrow}
          scriptAccent={rsvpSection.scriptAccent}
          title={rsvpSection.title}
          subtitle={rsvpSection.subtitle}
          dividerVariant="crest"
          className="mb-10 sm:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* RSVP Form Card */}
          <SectionReveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative bg-ivory/95 border border-maroon/65 p-6 sm:p-10 shadow-[var(--shadow-editorial)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 border border-gold/75"
              />

              <div className="relative z-10 space-y-6">
                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-guest-name"
                    className="block type-eyebrow text-[11px] text-maroon mb-2"
                  >
                    Guest Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rsvp-guest-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (errors.guestName) {
                        setErrors((prev) => ({ ...prev, guestName: undefined }));
                      }
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.guestName)}
                    aria-describedby={errors.guestName ? 'rsvp-name-error' : undefined}
                    className="w-full bg-ivory border border-gold/55 px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon"
                  />
                  {errors.guestName && (
                    <p
                      id="rsvp-name-error"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-maroon font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.guestName}</span>
                    </p>
                  )}
                </div>

                {/* Attendance Radio & Attendee Count */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <fieldset className="sm:col-span-7">
                    <legend className="type-eyebrow text-[11px] text-maroon mb-2">
                      Will You Attend?
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label
                        className={`flex items-center justify-center gap-2 border px-3 py-3 text-center cursor-pointer transition-colors ${
                          attendance === 'attending'
                            ? 'bg-maroon text-ivory border-maroon'
                            : 'bg-ivory text-maroon border-gold/55 hover:border-maroon'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendance"
                          value="attending"
                          checked={attendance === 'attending'}
                          onChange={() => setAttendance('attending')}
                          className="sr-only"
                        />
                        <span className="font-display tracking-[0.14em] uppercase text-[11px]">
                          Joyfully Attending
                        </span>
                      </label>

                      <label
                        className={`flex items-center justify-center gap-2 border px-3 py-3 text-center cursor-pointer transition-colors ${
                          attendance === 'not_attending'
                            ? 'bg-maroon text-ivory border-maroon'
                            : 'bg-ivory text-maroon border-gold/55 hover:border-maroon'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendance"
                          value="not_attending"
                          checked={attendance === 'not_attending'}
                          onChange={() => {
                            setAttendance('not_attending');
                            setErrors((prev) => ({ ...prev, attendeeCount: undefined }));
                          }}
                          className="sr-only"
                        />
                        <span className="font-display tracking-[0.14em] uppercase text-[11px]">
                          Unable to Attend
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  <div className="sm:col-span-5">
                    <label
                      htmlFor="rsvp-guest-count"
                      className="block type-eyebrow text-[11px] text-maroon mb-2"
                    >
                      Number of Attendees
                    </label>
                    <input
                      id="rsvp-guest-count"
                      type="number"
                      min={1}
                      max={maxGuests}
                      disabled={attendance !== 'attending'}
                      value={attendance === 'attending' ? attendeeCount : '0'}
                      onChange={(e) => {
                        setAttendeeCount(e.target.value);
                        if (errors.attendeeCount) {
                          setErrors((prev) => ({ ...prev, attendeeCount: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.attendeeCount)}
                      aria-describedby={
                        errors.attendeeCount ? 'rsvp-count-error' : undefined
                      }
                      className="w-full bg-ivory border border-gold/55 px-4 py-3 text-ink disabled:opacity-50 focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon"
                    />
                    {errors.attendeeCount && (
                      <p
                        id="rsvp-count-error"
                        role="alert"
                        className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-maroon font-medium"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.attendeeCount}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Message */}
                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block type-eyebrow text-[11px] text-maroon mb-2"
                  >
                    Blessings or Dietary Notes (Optional)
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a warm note, arrival details, or dietary preferences..."
                    className="w-full bg-ivory border border-gold/55 px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-maroon focus:ring-1 focus:ring-maroon resize-y"
                  />
                </div>

                {/* Submission Method Selector + Transparent Explanation */}
                <fieldset>
                  <legend className="type-eyebrow text-[11px] text-maroon mb-2">
                    Send RSVP Via
                  </legend>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <button
                      type="button"
                      onClick={() => {
                        setChannel('whatsapp');
                        setErrors((prev) => ({ ...prev, channel: undefined }));
                      }}
                      aria-pressed={channel === 'whatsapp'}
                      className={`inline-flex items-center justify-center gap-2 border px-4 py-2.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        channel === 'whatsapp'
                          ? 'bg-ivory border-maroon text-maroon font-semibold'
                          : 'bg-ivory/60 border-gold/50 text-ink-soft hover:border-maroon'
                      }`}
                    >
                      <Send className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.7} />
                      <span className="type-eyebrow text-[10px]">WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setChannel('email');
                        setErrors((prev) => ({ ...prev, channel: undefined }));
                      }}
                      aria-pressed={channel === 'email'}
                      className={`inline-flex items-center justify-center gap-2 border px-4 py-2.5 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        channel === 'email'
                          ? 'bg-ivory border-maroon text-maroon font-semibold'
                          : 'bg-ivory/60 border-gold/50 text-ink-soft hover:border-maroon'
                      }`}
                    >
                      <Mail className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.7} />
                      <span className="type-eyebrow text-[10px]">Email</span>
                    </button>
                  </div>

                  <p className="text-xs text-ink-soft bg-ivory/80 border border-gold/35 px-3.5 py-2.5 leading-relaxed">
                    {channel === 'whatsapp'
                      ? 'Direct WhatsApp submission: No database is used—confirming opens WhatsApp with your pre-filled RSVP message addressed directly to the host family.'
                      : 'Direct Email submission: No database is used—confirming opens your default email application with your pre-filled RSVP addressed directly to the host family.'}
                  </p>

                  {errors.channel && (
                    <p
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-maroon font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.channel}</span>
                    </p>
                  )}
                </fieldset>

                {/* Submit CTA */}
                <div className="pt-1 flex justify-center">
                  <RoyalScallopButton type="submit" variant="maroon" className="w-full sm:w-auto">
                    {channel === 'whatsapp' ? 'Send RSVP on WhatsApp' : 'Send RSVP via Email'}
                  </RoyalScallopButton>
                </div>

                {/* Direct Fallback Confirmation Banner */}
                {preparedLink && (
                  <div
                    role="status"
                    className="bg-ivory border border-gold p-4 text-sm text-ink space-y-1.5"
                  >
                    <p className="font-serif text-base text-maroon">
                      Thank you, {preparedLink.guestName}! Your RSVP message is ready.
                    </p>
                    <p className="text-xs text-ink-soft">
                      If {preparedLink.channel === 'whatsapp' ? 'WhatsApp' : 'your email app'} did
                      not open automatically,{' '}
                      <a
                        href={preparedLink.url}
                        target={preparedLink.channel === 'whatsapp' ? '_blank' : undefined}
                        rel={
                          preparedLink.channel === 'whatsapp'
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className="underline text-maroon font-medium"
                      >
                        click here to send it directly
                      </a>
                      .
                    </p>
                  </div>
                )}
              </div>
            </form>
          </SectionReveal>

          {/* WhatsApp Invitation Sharing Card */}
          <SectionReveal delay={0.14} className="lg:col-span-5">
            <div className="relative bg-ivory/95 border border-maroon/65 p-7 sm:p-10 text-center shadow-[var(--shadow-editorial)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 border border-gold/75"
              />
              <div className="relative z-10">
              <span className="type-eyebrow text-[10px] text-gold-dark block mb-2">
                Spread the Word
              </span>
              <h3 className="type-h2 text-maroon font-normal mb-3">
                {rsvpSection.shareHeading}
              </h3>

              <div className="max-w-[160px] mx-auto mb-5">
                <OrnamentalDivider variant="diamond" theme="gold" maxWidth="160px" />
              </div>

              <p className="text-ink-soft leading-relaxed mb-7">
                {rsvpSection.shareDescription}
              </p>

              <div className="space-y-3">
                <a
                  href={buildShareHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-maroon text-ivory border border-gold/75 px-6 py-3.5 hover:bg-burgundy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Share2 className="w-4 h-4 text-gold-light" strokeWidth={1.7} />
                  <span className="type-eyebrow text-xs text-ivory">
                    Share Invitation on WhatsApp
                  </span>
                </a>

                {shareUrl && (
                  <button
                    type="button"
                    onClick={handleCopyShareUrl}
                    className="w-full inline-flex items-center justify-center gap-2 bg-beige/70 text-maroon border border-gold/55 px-6 py-3 hover:bg-beige transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-4 h-4 text-maroon" strokeWidth={1.8} />
                        <span className="type-eyebrow text-[11px]">Invitation Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-gold-dark" strokeWidth={1.7} />
                        <span className="type-eyebrow text-[11px]">Copy Invitation URL</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {shareUrl && (
                <p className="mt-5 text-[11px] text-ink-soft break-all border-t border-gold/25 pt-4">
                  {shareUrl}
                </p>
              )}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

export default RSVPSection;
