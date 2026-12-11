import React, { useRef } from 'react';
import { motion, MotionConfig } from 'motion/react';
import Aurora from './Aurora';
import GradientText from './GradientText';
import BlurText from './BlurText';
import Meteor from './Meteor';
import RadialRevealButton from './originkit/ui/radial-reveal-button';

export default function Hero({ ready = true }) {
  const meteorAnchorRef = useRef(null);

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="hero relative overflow-hidden bg-[#141414]"
        style={{ backgroundColor: '#141414' }}
      >
      {/* Full-screen Aurora Background */}
      <div
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-[#141414]"
        style={{ backgroundColor: '#141414' }}
        aria-hidden="true"
      >
        <Aurora
          colorStops={["#d71426", "#f36f21", "#d71426"]}
          amplitude={0.55}
          blend={0.35}
          height={0.2}
          speed={1.15}
          glow={0.2}
          direction="bottom"
          scale={0.75}
          brightness={0.6}
        />
      </div>

      {/* Full-screen Interactive 3D Meteor + Screen-wide Embers Layer */}
      <motion.div
        initial={{ filter: 'blur(10px)', opacity: 0, scale: 0.96 }}
        animate={
          ready
            ? { filter: 'blur(0px)', opacity: 1, scale: 1 }
            : { filter: 'blur(10px)', opacity: 0, scale: 0.96 }
        }
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 pointer-events-none z-[1]"
      >
        <Meteor anchorRef={meteorAnchorRef} />
      </motion.div>

      <div className="wrap relative z-10">
        {/* Main Hero Grid: 60% Title Section / 40% Placeholder & Content Section */}
        <div className="hero-grid">
          {/* Left Column (60%): 2-line title scaled up & tagline strictly right-aligned */}
          <div className="copy">
            <h1 className="disp">
              <BlurText
                text="one spark away"
                effect="blur"
                animateBy="words"
                direction="bottom"
                distance={40}
                blur={10}
                trigger={ready ? 'load' : 'manual'}
                delay={60}
                stepDuration={0.3}
                className="justify-end whitespace-nowrap"
                as="span"
              />
              <BlurText
                text="from extraordinary"
                effect="blur"
                animateBy="words"
                direction="bottom"
                distance={40}
                blur={10}
                trigger={ready ? 'load' : 'manual'}
                delay={80}
                initialDelay={160}
                stepDuration={0.3}
                className="justify-end whitespace-nowrap items-baseline"
                as="span"
                renderWord={(wordIndex, content, wordText) => {
                  if (wordText === 'extraordinary') {
                    return (
                      <em className="not-italic inline-block">
                        <GradientText
                          colors={["#d71426", "#fb8323", "#005e88", "#d71426", "#f36f21"]}
                          animationSpeed={4}
                          variant="flow"
                          glow={0.25}
                          pauseOnHover
                        >
                          extraordinary
                        </GradientText>
                      </em>
                    );
                  }
                  return content;
                }}
              />
            </h1>
            <motion.div
              className="tag"
              initial={{ opacity: 0, filter: 'blur(10px)', y: 40 }}
              animate={
                ready
                  ? { opacity: 1, filter: 'blur(0px)', y: 0 }
                  : { opacity: 0, filter: 'blur(10px)', y: 40 }
              }
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <BlurText
                text="Giving ideas a look, a voice and a life of their own."
                effect="blur"
                animateBy="words"
                direction="bottom"
                distance={40}
                blur={10}
                trigger={ready ? 'load' : 'manual'}
                delay={25}
                initialDelay={220}
                stepDuration={0.25}
                className="justify-end"
                as="span"
              />
            </motion.div>
          </div>

          {/* Right Column (40%): Horizontal anchor for 3D Meteor + Studio lead & CTA buttons */}
          <div className="flex flex-col justify-center lg:self-stretch lg:justify-end lg:pb-4 items-start gap-4 max-w-md w-full">
            {/* Anchor slot preserving horizontal position (and vertical spacing on mobile) */}
            <div
              ref={meteorAnchorRef}
              aria-hidden="true"
              className="w-full h-[270px] sm:h-[330px] lg:h-0 pointer-events-none"
            />

            {/* Studio Lead Description & Actions */}
            <div className="side relative z-10 text-left w-full">
              <BlurText
                text="Flame Head is a design studio from Kerala, India. We are your design solution for brands, ideas and everything in between."
                effect="blur"
                animateBy="words"
                direction="bottom"
                distance={40}
                blur={10}
                trigger={ready ? 'load' : 'manual'}
                delay={15}
                initialDelay={180}
                stepDuration={0.28}
                className="lead text-[#C2B8AD]"
                as="p"
              />
              <motion.div
                className="cta flex flex-wrap gap-3.5 mt-4 justify-start"
                initial={{ filter: 'blur(10px)', opacity: 0, y: 40 }}
                animate={
                  ready
                    ? { filter: 'blur(0px)', opacity: 1, y: 0 }
                    : { filter: 'blur(10px)', opacity: 0, y: 40 }
                }
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <RadialRevealButton
                  label="View our works"
                  link="#showcase"
                  newTab={false}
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
                  renderLabel={() => (
                    <BlurText
                      text="View our works"
                      effect="blur"
                      direction="bottom"
                      distance={40}
                      blur={10}
                      trigger={ready ? 'load' : 'manual'}
                      delay={25}
                      initialDelay={340}
                      stepDuration={0.25}
                      as="span"
                    />
                  )}
                />
                <RadialRevealButton
                  label="Kickstart your idea"
                  link="#contact"
                  newTab={false}
                  padding="17px 24px"
                  rounded={100}
                  border={{ borderWidth: 1, borderStyle: 'solid', borderColor: 'rgba(255, 244, 232, 0.8)' }}
                  colors={{
                    fill: 'transparent',
                    textColor: '#FFF4E8',
                    hoverFill: '#FFF4E8',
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
                  style={{ minHeight: 51 }}
                  renderLabel={() => (
                    <BlurText
                      text="Kickstart your idea"
                      effect="blur"
                      direction="bottom"
                      distance={40}
                      blur={10}
                      trigger={ready ? 'load' : 'manual'}
                      delay={25}
                      initialDelay={400}
                      stepDuration={0.25}
                      as="span"
                    />
                  )}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Section Identifier Tag - offset upwards so it is 100% visible above the fold */}
        <div className="lab">
          <div className="flex items-center gap-2">
            <b>00</b>
            <span>&lt;first_look&gt;</span>
          </div>
          <span className="text-xs text-[#827970] font-mono hidden sm:inline">
            Kerala, IN — 09°58'N 76°17'E
          </span>
        </div>
      </div>
    </section>
    </MotionConfig>
  );
}
