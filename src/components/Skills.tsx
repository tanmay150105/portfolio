import React from 'react';

const skillCategories = [
  {
    title: 'Core Languages',
    skills: [
      'C++ (DSA & OOP)',
      'Python',
      'JavaScript',
      'SQL',
    ],
  },
  {
    title: 'Backend & Databases',
    skills: [
      'Node.js',
      'Express.js',
      'Flask',
      'REST APIs',
      'MySQL',
    ],
  },
  {
    title: 'Practices & Testing',
    skills: [
      'MVC & Modular Structure',
      'Fallback & Cache Handling',
      'Unit Testing (unittest / pytest)',
      'In-Memory / Privacy-Aware Processing',
    ],
  },
  {
    title: 'Tools & Environment',
    skills: [
      'Linux CLI',
      'Git & GitHub',
      'Postman',
      'VS Code',
      'Kaggle Notebooks',
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-6" style={{ background: 'white' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4" style={{ color: 'var(--deep-navy)' }}>
            Skills
          </h2>
          <div
            className="w-24 h-1 mx-auto rounded-full"
            style={{ background: 'var(--primary-mint)' }}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-6 bg-white border border-[var(--slate-gray)] shadow-md"
            >
              <h3
                className="mb-3 text-lg font-semibold"
                style={{ color: 'var(--primary-mint)' }}
              >
                {cat.title}
              </h3>
              <ul className="list-disc list-inside text-[var(--deep-navy)]">
                {cat.skills.map((skill, i) => (
                  <li key={i} className="mb-1">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}