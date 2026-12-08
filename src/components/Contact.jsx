import React, { useState } from 'react';
import LightRays from './LightRays';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="touch relative min-h-screen flex flex-col justify-between bg-[#000000] text-[#FFF4E8] overflow-hidden border-t border-[#FFF4E8]/20"
      style={{
        background: '#000',
      }}
    >
      {/* LightRays Interactive WebGL Background */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <LightRays
          raysOrigin="bottom-center"
          raysColor="#fb8323"
          raysSpeed={0.65}
          lightSpread={1.73}
          rayLength={1.7}
          glow={0.65}
          haze={0.65}
          followMouse={false}
          mouseInfluence={0.15}
          rayDensity={0.4}
          raySharpness={0}
          atmosphere={0}
          intensity={0.45}
          fadeDistance={1.1}
          saturation={0.85}
          noiseAmount={0.02}
          distortion={0.3}
        />
      </div>

      <div className="wrap relative z-10 w-full flex-1 grid gap-6 lg:gap-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto]">
        {/* Top Header Statement */}
        <div className="hd lg:col-span-2">
          <div className="lab pb-3 mb-4 border-b border-[#FFF4E8]/20 flex items-baseline justify-end w-full">
            <div className="flex items-center gap-3">
              <b className="text-[#E5372A] font-medium text-base">05</b>
              <span
                className="font-mono text-sm tracking-wider text-[#FFF4E8]"
                style={{ fontFamily: 'var(--label)' }}
              >
                &lt;contact&gt;
              </span>
            </div>
          </div>

          <h2
            className="disp text-5xl sm:text-7xl lg:text-8xl uppercase leading-none"
            style={{ fontFamily: 'var(--title)' }}
          >
            Got a <em className="not-italic text-[#E5372A]">spark?</em>
          </h2>
          <p
            className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.04em] mt-2 text-[#FFF4E8]"
            style={{ fontFamily: 'var(--text)' }}
          >
            Let’s make it happen.
          </p>
        </div>

        {/* Right Column: CTA, Mail & Navigation */}
        <div className="r lg:col-start-2 flex flex-col items-start lg:items-end text-left lg:text-right justify-end gap-5 lg:gap-6">
          <h3
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-[#FFF4E8]"
            style={{ fontFamily: 'var(--text)' }}
          >
            Keep that creative spark alive
          </h3>

          {/* Start a project triggers inline inquiry form */}
          {!isFormOpen ? (
            <button
              type="button"
              onClick={() => setIsFormOpen(true)}
              className="btn btn-p"
            >
              Start a project
            </button>
          ) : (
            <div className="w-full max-w-md bg-[#1C1B1B] border border-[#2A2522] p-6 text-left">
              {submitted ? (
                <div className="py-6 text-center flex flex-col items-center gap-3">
                  <span className="text-[#E5372A] text-2xl font-bold">✓</span>
                  <h4 className="text-xl font-bold font-mono">Inquiry Received</h4>
                  <p className="text-xs text-[#C2B8AD] font-mono">
                    Thanks, {formData.name}. We'll connect with you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3 font-mono text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-[#2A2522]">
                    <span className="uppercase text-[#FDA83A]">Project Inquiry</span>
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="text-[#827970] hover:text-[#FFF4E8]"
                    >
                      ✕ Close
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-10 px-3 bg-[#141414] border border-[#2A2522] text-[#FFF4E8] focus:border-[#FDA83A] outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-10 px-3 bg-[#141414] border border-[#2A2522] text-[#FFF4E8] focus:border-[#FDA83A] outline-none"
                  />
                  <textarea
                    rows="2"
                    placeholder="Project Scope..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 bg-[#141414] border border-[#2A2522] text-[#FFF4E8] focus:border-[#FDA83A] outline-none resize-none"
                  />
                  <button type="submit" className="btn btn-p h-11 text-xs">
                    Send Inquiry →
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Email & Footer Nav aligned to the same width */}
          <div className="inline-flex flex-col items-start lg:items-end gap-5 lg:gap-6 max-w-full">
            {/* Static top divider + interactive email link */}
            <div className="w-full border-t border-[#FFF4E8]/20 pt-6 flex justify-start lg:justify-end">
              <a
                className="mail group relative inline-block font-normal tracking-[-0.03em] pb-1"
                style={{
                  fontFamily: 'var(--label)',
                  fontSize: 'clamp(22px, 2.5vw, 36px)',
                  lineHeight: 1.2,
                }}
                href="mailto:hello@flamehead.pro"
              >
                <span>
                  hello<em className="not-italic text-[#FDA83A]">@flamehead.pro</em>
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full bg-[#FDA83A] origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-out"
                />
              </a>
            </div>

            {/* Footer Nav */}
            <nav
              className="flex flex-wrap gap-x-8 gap-y-3 justify-start lg:justify-end text-lg sm:text-xl tracking-[-0.03em] text-[#FFF4E8]"
              style={{ fontFamily: 'var(--text)' }}
            >
              <a href="#top" className="hover:text-[#FDA83A] transition-colors">
                Home
              </a>
              <a href="#showcase" className="hover:text-[#FDA83A] transition-colors">
                Showcase
              </a>
              <a href="#services" className="hover:text-[#FDA83A] transition-colors">
                Services
              </a>
              <a href="#about" className="hover:text-[#FDA83A] transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-[#FDA83A] transition-colors">
                Contact Us
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Legal / Back to Top Bar */}
        <div className="fl lg:col-span-2 flex flex-wrap justify-between items-center gap-4 pt-6 md:pt-8 border-t border-[#FFF4E8]/20 font-mono text-sm text-[#827970] w-full">
          <div>Flame Head · Kerala, India</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#FDA83A] transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-[#FDA83A] transition-colors">
              Cookies
            </a>
            <a
              href="#top"
              onClick={scrollToTop}
              className="text-[#E5372A] hover:text-[#F36F21] font-semibold transition-colors"
            >
              Back to the top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
