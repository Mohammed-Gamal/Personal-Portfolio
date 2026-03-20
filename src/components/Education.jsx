import { motion } from 'framer-motion';

const education = [
  {
    degree: "MSc in Computer Science",
    school: "University of Debrecen",
    desc: "Fully funded graduate program focusing on advanced algorithms and artificial intelligence.",
    tag: "Fully Funded Scholar",
    icon: "school"
  },
  {
    degree: "Undergraduate Degree",
    school: "Suez Canal University",
    desc: "Completed bachelor's degree with exceptional performance, focusing on foundational CS principles.",
    tag: "Ranked 1st in Class",
    icon: "military_tech"
  }
];

export default function Education() {
  return (
    <section id="education" className="py-32 bg-surface-container-low px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <span className="font-label text-tertiary text-xs uppercase tracking-[0.3em]">Academic Journey</span>
          <h2 className="font-headline text-4xl font-bold text-white mt-4">Education</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-10 rounded-xl relative group overflow-hidden"
            >
              <span className="material-symbols-outlined absolute top-6 right-6 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">
                {edu.icon}
              </span>
              <div className="text-primary font-label text-sm mb-4">{edu.degree}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{edu.school}</h3>
              <p className="text-on-surface-variant mb-6">{edu.desc}</p>
              <div className="flex items-center gap-2 text-tertiary font-label text-xs uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm">stars</span>
                {edu.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
