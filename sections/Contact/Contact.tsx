'use client';

import React, { useState } from 'react';
import { personalInfo } from '@/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Badge,
  Label,
  Input,
  Textarea,
  Button,
} from '@/components/ui';
import { SocialIcon } from '@/components/SocialIcons';
import { CrosshairFrame } from '@/components/CrosshairFrame';
import { CheckCircle2, AlertCircle, Send, ExternalLink } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    contactInfo: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your name.');
      return;
    }

    if (!formData.contactInfo.trim()) {
      setStatus('error');
      setErrorMessage('Please provide a preferred contact method (handle, profile, or platform).');
      return;
    }

    if (!formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please include a message or inquiry overview.');
      return;
    }

    setStatus('submitting');
    // Simulated dispatch state
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', contactInfo: '', subject: '', message: '' });
    }, 400);
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="relative w-full py-24 bg-[var(--bg-elevated)]/40 focus:outline-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Scope & Verified Profiles */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <Badge
                variant="outline"
                className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] border-[var(--border)] bg-[var(--muted)]/50"
              >
                05 // DISPATCH & ADVISORY
              </Badge>
              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[var(--foreground)]"
              >
                Let&apos;s work together!
              </h2>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
                Available for advisory engagements, high-throughput distributed systems design,
                and technical architecture reviews.
              </p>
            </div>

            {/* Scope Overview Box */}
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] space-y-4 shadow-sm">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">
                Engagement Focus
              </h3>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                  <span>High-concurrency backend services & event topologies</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Cloud FinOps, multi-region failover, & latency budgets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Resilient Web applications & design system architecture</span>
                </li>
              </ul>
            </div>

            {/* Verified Public Profiles (ZERO raw email) */}
            <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                  Verified Profiles & Channels
                </h3>
                <span className="text-xs font-mono text-emerald-500 font-semibold">AUTHENTICATED</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {personalInfo.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl border border-[var(--border)] bg-[var(--muted)]/50 hover:border-[var(--accent-primary)]/50 hover:bg-[var(--card)] transition-colors text-xs font-semibold text-[var(--foreground)] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                  >
                    <span className="flex items-center gap-2">
                      <SocialIcon name={social.icon} className="w-4 h-4 text-[var(--accent-primary)]" />
                      <span>{social.name}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Contact Dispatch Form */}
          <div className="lg:col-span-7">
            <CrosshairFrame showGrid className="rounded-2xl p-6 sm:p-8 bg-[var(--card)]">
              <CardHeader className="p-0 pb-6 border-b border-[var(--border)] mb-6 space-y-1">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="font-mono text-xs text-[var(--accent-primary)] border-[var(--border)]"
                  >
                    DIRECT TRANSMISSION // GATEWAY
                  </Badge>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">
                    RESPONSE TIME &le; 24H
                  </span>
                </div>
                <CardTitle className="text-xl sm:text-2xl font-bold text-[var(--foreground)] pt-2">
                  Initiate Advisory Request
                </CardTitle>
              </CardHeader>

              {status === 'success' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-12 px-6 text-center space-y-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-[var(--foreground)]">
                    Transmission Dispatched
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto leading-relaxed">
                    Thank you. Your message has been received. Theodore will review your architectural inquiry and respond promptly.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    className="border-[var(--border)] text-xs font-mono uppercase tracking-wider"
                  >
                    Send Another Transmission
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {status === 'error' && errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg border border-red-500/40 bg-red-500/10 text-xs sm:text-sm text-red-600 dark:text-red-400 flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name" className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                        Full Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ada Lovelace"
                        required
                        className="bg-[var(--card)] border-[var(--border)] text-[var(--foreground)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-info" className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                        Preferred Contact / Handle <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contact-info"
                        name="contactInfo"
                        value={formData.contactInfo}
                        onChange={handleChange}
                        placeholder="@username or linkedin.com/in/..."
                        required
                        className="bg-[var(--card)] border-[var(--border)] text-[var(--foreground)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-subject" className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Subject / Topic
                    </Label>
                    <Input
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Distributed Systems Architecture Advisory"
                      className="bg-[var(--card)] border-[var(--border)] text-[var(--foreground)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message" className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                      Inquiry Scope & Details <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Outline system requirements, latency goals, or timeline..."
                      rows={5}
                      required
                      className="bg-[var(--card)] border-[var(--border)] text-[var(--foreground)] resize-y min-h-[120px]"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full gap-2 font-semibold shadow-sm"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{status === 'submitting' ? 'Transmitting...' : 'Dispatch Inquiry'}</span>
                    </Button>
                  </div>
                </form>
              )}
            </CrosshairFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
