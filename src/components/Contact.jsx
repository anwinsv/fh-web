import React, { useState } from 'react';
import instagramIcon from '../../assets/instagram.svg';
import linkedinIcon from '../../assets/linkedin.svg';
import githubIcon from '../../assets/github.svg';
import behanceIcon from '../../assets/behance.svg';
import mascotSvg from '../assets/images/fh_mascot.svg';
import LightRays from './LightRays';
import CurvedLoop from './CurvedLoop';
import RadialRevealButton from './originkit/ui/radial-reveal-button';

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
      className="touch relative z-[14] min-h-screen flex flex-col justify-between bg-[#000000] text-[#FFF4E8] overflow-hidden border-t border-[#FFF4E8]/20"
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

      <div className="wrap relative z-10 w-full flex-1 grid gap-5 lg:gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr_auto_auto]">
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
        </div>

        {/* Middle Content: Heading, Left Nav (aligned to Email bottom), Right CTA & Email */}
        <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-y-5 lg:gap-y-6 lg:gap-x-8 items-start self-start">
          <h3
            className="order-1 lg:order-none lg:col-start-2 lg:row-start-1 lg:text-right text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-[#FFF4E8]"
            style={{ fontFamily: 'var(--text)' }}
          >
            Keep that creative spark alive
          </h3>

          {/* Footer Nav (3x2 Grid) + Social Icons on Left */}
          <nav
            className="order-3 lg:order-none lg:col-start-1 lg:row-start-2 lg:self-end grid grid-cols-3 gap-x-8 sm:gap-x-10 lg:gap-x-12 gap-y-5 items-center justify-items-start text-lg sm:text-xl leading-none sm:leading-none tracking-[-0.03em] text-[#FFF4E8]"
            style={{ fontFamily: 'var(--text)' }}
          >
            <a href="#top" className="hover:text-[#FDA83A] transition-colors">
              Home
            </a>
            <a href="#services" className="hover:text-[#FDA83A] transition-colors">
              Services
            </a>
            <a href="#contact" className="hover:text-[#FDA83A] transition-colors">
              Connect
            </a>
            <a href="#showcase" className="hover:text-[#FDA83A] transition-colors">
              Showcase
            </a>
            <a href="#about" className="hover:text-[#FDA83A] transition-colors">
              Story
            </a>
            <div className="flex items-center gap-4">
              {[
                { label: 'Instagram', icon: instagramIcon, href: '#' },
                { label: 'LinkedIn', icon: linkedinIcon, href: '#' },
                { label: 'GitHub', icon: githubIcon, href: '#' },
                { label: 'Behance', icon: behanceIcon, href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="group inline-flex items-center justify-center w-5 h-5"
                >
                  <span
                    aria-hidden="true"
                    className="block w-5 h-5 bg-[#FFF4E8] group-hover:bg-[#FDA83A] transition-colors"
                    style={{
                      WebkitMaskImage: `url("${item.icon}")`,
                      maskImage: `url("${item.icon}")`,
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskPosition: 'center',
                      WebkitMaskSize: 'contain',
                      maskSize: 'contain',
                    }}
                  />
                </a>
              ))}
            </div>
          </nav>

          {/* Right Column: CTA & Mail */}
          <div className="r order-2 lg:order-none lg:col-start-2 lg:row-start-2 flex flex-col items-start lg:items-end text-left lg:text-right justify-start gap-5 lg:gap-6">
            {/* Start a project triggers inline inquiry form */}
            {!isFormOpen ? (
              <div className="inline-block" onClick={() => setIsFormOpen(true)}>
                <RadialRevealButton
                  label="Start a project"
                  padding="18px 24px"
                  rounded={100}
                  border={{ borderWidth: 0, borderStyle: 'none', borderColor: 'transparent' }}
                  colors={{
                    fill: '#E5372A',
                    textColor: '#FFF4E8',
                    hoverFill: '#FDA83A',
                    hoverTextColor: '#141414',
                  }}
                  font={{
                    fontFamily: 'var(--label)',
                    fontSize: 15,
                    fontWeight: 500,
                    letterSpacing: '0em',
                    lineHeight: 1,
                    textAlign: 'center',
                  }}
                  style={{
                    minHeight: 52,
                    boxShadow: '0 0 24px rgba(229, 55, 42, 0.4)',
                  }}
                />
              </div>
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
                    <RadialRevealButton
                      label="Send Inquiry →"
                      buttonType="submit"
                      padding="14px 20px"
                      rounded={100}
                      border={{ borderWidth: 0, borderStyle: 'none', borderColor: 'transparent' }}
                      colors={{
                        fill: '#E5372A',
                        textColor: '#FFF4E8',
                        hoverFill: '#FDA83A',
                        hoverTextColor: '#141414',
                      }}
                      font={{
                        fontFamily: 'var(--label)',
                        fontSize: 12,
                        fontWeight: 500,
                        letterSpacing: '0em',
                        lineHeight: 1,
                        textAlign: 'center',
                      }}
                      style={{
                        width: '100%',
                        minHeight: 44,
                        boxShadow: '0 0 24px rgba(229, 55, 42, 0.4)',
                      }}
                    />
                  </form>
                )}
              </div>
            )}

            {/* Static top divider + interactive email link */}
            <div className="inline-flex max-w-full border-t border-[#FFF4E8]/20 pt-6 justify-start lg:justify-end">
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
          </div>
        </div>

        {/* Full-Width Interactive CurvedLoop Wordmark */}
        <div className="lg:col-span-2 w-full">
          <CurvedLoop
            marqueeText="Flame Head"
            shape="line"
            speed={1.5}
            curveAmount={400}
            direction="left"
            fontSize={180}
            fontWeight={800}
            letterSpacing={0}
            separatorSrc={mascotSvg}
            outline={false}
            colors={['#E5372A', '#F36F21', '#FDA83A', '#FFF4E8']}
            scrollBoost={2}
            edgeFade={0.2}
            interactive={true}
            pauseOnHover
            color="#ffffff"
          />
        </div>

        {/* Bottom Legal / Back to Top Bar */}
        <div className="fl lg:col-span-2 flex flex-wrap justify-between items-center gap-4 pt-4 md:pt-5 border-t border-[#FFF4E8]/20 font-mono text-sm text-[#827970] w-full">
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
