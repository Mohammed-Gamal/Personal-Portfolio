import { motion } from 'framer-motion';

const contactItems = [
  { 
    title: "Send an Email", 
    value: "1Mohamed.Gamal54@gmail.com", 
    icon: "mail", 
    className: "md:col-span-2 md:row-span-2" 
  },
  { title: "LinkedIn", icon: "share", className: "md:col-span-2" },
  { title: "GitHub", icon: "code_blocks", className: "md:col-span-1" },
  { title: "X / Twitter", icon: "terminal", className: "md:col-span-1" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[160px]">
        {contactItems.map((item, i) => (
          <motion.a
            key={i}
            whileHover={{ y: -5 }}
            className={`glass-card p-8 flex flex-col justify-between group cursor-pointer ${item.className}`}
          >
            <span className="material-symbols-outlined text-primary text-3xl">{item.icon}</span>
            <div>
              <h3 className="text-xl font-bold text-white">{item.title}</h3>
              {item.value && <p className="text-sm text-on-surface-variant">{item.value}</p>}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
