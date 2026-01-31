import { motion } from 'framer-motion';

const partners = [
  { name: 'King Saud University', abbr: 'KSU' },
  { name: 'American University of Beirut', abbr: 'AUB' },
  { name: 'Qatar Foundation', abbr: 'QF' },
  { name: 'Dubai Future', abbr: 'DF' },
  { name: 'Abu Dhabi Education', abbr: 'ADEK' },
  { name: 'Cairo University', abbr: 'CU' },
];

const TrustedBySection = () => {
  return (
    <section className="py-12 bg-secondary/30 border-y border-border/50">
      <div className="container">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-muted-foreground mb-8"
        >
          TRUSTED BY LEADING INSTITUTIONS ACROSS THE MIDDLE EAST
        </motion.p>

        <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-teal-100 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{partner.abbr}</span>
              </div>
              <span className="hidden sm:block text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
