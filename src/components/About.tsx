import { ShieldCheck, Layers } from 'lucide-react';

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
            <p className="mb-6" style={{ color: 'white', lineHeight: 1.8 }}>
              I&apos;m a B.Tech CSE student at Dr. Akhilesh Das Gupta Institute of Professional Studies, GGSIPU (CGPA 9.0/10.0)
              building a foundation in C++, Python, SQL, and Linux. Across my coursework and projects, I focus on breaking
              problems into separate modules, handling missing data or API failures with local fallbacks, and documenting
              known system limitations clearly.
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
                  style={{ background: 'rgba(59, 186, 156, 0.15)' }}
                >
                  <Layers size={24} style={{ color: 'var(--primary-mint)' }} />
                </div>
                <div>
                  <h4 className="mb-2" style={{ color: 'var(--deep-navy)' }}>
                    Modular Code &amp; Fallbacks
                  </h4>
                  <p style={{ color: 'var(--light-gray)' }}>
                    Separating logic from APIs and state changes, with local fallbacks when external services fail.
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
                  style={{ background: 'rgba(59, 186, 156, 0.15)' }}
                >
                  <ShieldCheck size={24} style={{ color: 'var(--primary-mint)' }} />
                </div>
                <div>
                  <h4 className="mb-2" style={{ color: 'var(--deep-navy)' }}>
                    Privacy &amp; Validation
                  </h4>
                  <p style={{ color: 'var(--light-gray)' }}>
                    Avoiding unnecessary disk storage, checking for data leakage, and testing edge cases before deployment.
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