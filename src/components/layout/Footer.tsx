import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Instagram, Youtube } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { enquiryService } from '../../services';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await enquiryService.subscribeNewsletter(email);
      setStatus('success');
      setMessage(res.message);
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Please enter a valid email address.');
    }
  };

  return (
    <footer className="bg-[#242122] text-[#F7F3ED] border-t border-[#B18A55]/30">
      {/* SECTION 10A — Newsletter Band */}
      <div className="bg-[#54202C] border-b border-[#B18A55]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] mb-2">
                Private Invitations & Lookbooks
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#F7F3ED]">
                Stay in the World of VAYRA.
              </h2>
              <p className="mt-2.5 text-sm text-[#DCCDBB] max-w-lg leading-relaxed">
                Receive seasonal capsule previews, textile stories, and private atelier trunk show notes.
              </p>
            </div>

            <div className="lg:col-span-6">
              {status === 'success' ? (
                <div className="flex items-start gap-3 bg-[#3C151E] border border-[#B18A55]/50 p-4">
                  <CheckCircle2 className="h-5 w-5 text-[#B18A55] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#F7F3ED] font-medium">
                      Subscribed (Demo Mode)
                    </p>
                    <p className="text-xs text-[#DCCDBB] mt-1">{message}</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate>
                  <label htmlFor="vayra-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      id="vayra-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                      }}
                      placeholder="Enter your email address"
                      className="flex-1 bg-[#FFFFFF]/10 border border-[#DCCDBB]/35 px-4 py-3 text-sm text-[#F7F3ED] placeholder:text-[#DCCDBB]/60 focus:border-[#B18A55] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 bg-[#B18A55] hover:bg-[#9C7745] text-white px-7 py-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
                    >
                      Subscribe
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {status === 'error' && (
                    <p className="text-xs text-[#C8A7A0] mt-2" role="alert">
                      {message}
                    </p>
                  )}
                  <p className="text-[11px] text-[#DCCDBB]/70 mt-2.5">
                    Demo Notice: Saved locally in browser storage only. No real marketing emails are sent.{' '}
                    <Link to="/policies/privacy" className="underline hover:text-white">
                      Sample Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 10B — Main Footer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" showTagline />
            <p className="text-sm text-[#DCCDBB]/85 leading-relaxed max-w-sm">
              {siteConfig.brand.shortDescription}
            </p>
            <div className="text-xs text-[#DCCDBB]/75 space-y-1 pt-1">
              <p>{siteConfig.contact.addressLine1}</p>
              <p>{siteConfig.contact.addressLine2}</p>
              <p>{siteConfig.contact.email} · {siteConfig.contact.phone}</p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="VAYRA on Instagram (Demo Link)"
                className="flex h-9 w-9 items-center justify-center border border-[#DCCDBB]/25 text-[#DCCDBB] hover:border-[#B18A55] hover:text-[#B18A55] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.pinterest}
                target="_blank"
                rel="noreferrer"
                aria-label="VAYRA on Pinterest (Demo Link)"
                className="flex h-9 w-9 items-center justify-center border border-[#DCCDBB]/25 text-[#DCCDBB] hover:border-[#B18A55] hover:text-[#B18A55] transition-colors text-xs font-serif font-semibold"
              >
                P
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="VAYRA on YouTube (Demo Link)"
                className="flex h-9 w-9 items-center justify-center border border-[#DCCDBB]/25 text-[#DCCDBB] hover:border-[#B18A55] hover:text-[#B18A55] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial-sc text-xs tracking-[0.22em] uppercase text-[#B18A55] mb-4">
              Shop Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.footerCategories.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-[#DCCDBB]/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial-sc text-xs tracking-[0.22em] uppercase text-[#B18A55] mb-4">
              Atelier & Service
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.footerBrand.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-[#DCCDBB]/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {siteConfig.navigation.footerCustomerService.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-[#DCCDBB]/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="lg:col-span-2">
            <h3 className="font-editorial-sc text-xs tracking-[0.22em] uppercase text-[#B18A55] mb-4">
              Policies (Sample)
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.footerLegal.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-[#DCCDBB]/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#DCCDBB]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DCCDBB]/65">
          <p>
            © {siteConfig.brand.foundedYear} {siteConfig.brand.name} — &ldquo;{siteConfig.brand.tagline}&rdquo; · Fictional Fashion Demonstration by{' '}
            <span className="text-[#B18A55] font-medium">{siteConfig.brand.developedBy}</span>.
          </p>
          <p>
            Stage 1 Frontend Demonstration · Backend, Admin CMS &amp; Live Payments planned for Stage 2.
          </p>
        </div>
      </div>
    </footer>
  );
}
