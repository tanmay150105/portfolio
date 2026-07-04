import { Heart, Coffee } from 'lucide-react';

export function About() {
  return (
    <section
      id="about"
      className="py-20 px-6"
      style={{ background: 'var(--dark-gray)' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4" style={{ color: 'white' }}>
            About Me
          </h2>
          <div
            className="w-24 h-1 mx-auto rounded-full"
            style={{ background: 'var(--primary-mint)' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="mb-6" style={{ color: 'white' }}>
              I'm a B.Tech CSE student at Dr. ADGIPS, GGSIPU who approaches every problem with one question:
              what breaks this, and how do I prevent it structurally? My work spans face recognition systems,
              multi-engine cybersecurity threat detection, autonomous AI agents, and disaster analytics pipelines —
              each built with explicit architecture decisions and documented trade-offs. I understand every system
              I build, including what I chose not to do and why. I'm not chasing features — I'm building things
              that are correct, maintainable, and honest about their own limitations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div
              className="p-6 rounded-2xl transition-all hover:scale-103"
              style={{
                background: 'white',
                boxShadow: '0 4px 20px rgba(112, 119, 147, 0.1)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="p-3 rounded-xl"
                  style={{ background: 'var(--primary-mint)', opacity: 0.2 }}
                >
                  <Heart size={24} style={{ color: 'var(--primary-mint)' }} />
                </div>
                <div>
                  <h4 className="mb-2" style={{ color: 'var(--deep-navy)' }}>
                    Architecture First
                  </h4>
                  <p style={{ color: 'var(--light-gray)' }}>
                    System design, documented trade-offs, and root-cause thinking before a single line of code is written
                  </p>
                </div>
              </div>
            </div>
            <div
              className="p-6 rounded-2xl transition-all hover:scale-103"
              style={{
                background: 'white',
                boxShadow: '0 4px 20px rgba(112, 119, 147, 0.1)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="p-3 rounded-xl"
                  style={{ background: 'var(--primary-mint)', opacity: 0.2 }}
                >
                  <Coffee size={24} style={{ color: 'var(--primary-mint)' }} />
                </div>
                <div>
                  <h4 className="mb-2" style={{ color: 'var(--deep-navy)' }}>
                    Privacy & Security by Design
                  </h4>
                  <p style={{ color: 'var(--light-gray)' }}>
                    Data protection and threat resilience built as structural constraints — not afterthoughts or config flags
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}