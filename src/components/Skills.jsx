import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: "Programming",
    icon: "code",
    tags: ["Python", "C++", "Java", "SQL"]
  },
  {
    title: "Machine Learning",
    icon: "psychology",
    tags: ["PyTorch", "Scikit-Learn", "NLP"]
  },
  {
    title: "Algorithms",
    icon: "account_tree",
    tags: ["Optimisation", "Data Structures", "Complexity"]
  },
  {
    title: "Data Science",
    icon: "monitoring",
    tags: ["Visualization", "Stats", "Big Data"]
  }
];

export default function Skills() {
  // Animation variants for the grid container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  // Animation variants for individual skill cards
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-32 bg-surface px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-16">
          
          {/* Header Column: Title and Description */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <span className="font-label text-tertiary text-xs uppercase tracking-[0.3em]">Capabilities</span>
            <h2 className="font-headline text-4xl font-bold text-white mt-4 mb-8">Technical Proficiency</h2>
            <p className="text-on-surface-variant leading-relaxed">
              A multidisciplinary skill set developed through rigorous academic research and practical implementation of complex systems.
            </p>
          </motion.div>

          {/* Skills Grid: 2x2 layout on larger screens */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 grid sm:grid-cols-2 gap-4"
          >
            {skillGroups.map((group, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, backgroundColor: "rgba(34, 42, 61, 1)" }}
                className="bg-surface-container p-8 rounded-xl transition-colors border border-white/5 group"
              >
                <span className="material-symbols-outlined text-primary mb-6 block text-3xl group-hover:scale-110 transition-transform">
                  {group.icon}
                </span>
                <h4 className="font-headline text-lg font-bold text-white mb-4">{group.title}</h4>
                <div className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="bg-[#2d3449] px-3 py-1 rounded-full text-xs font-label text-on-surface-variant border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
