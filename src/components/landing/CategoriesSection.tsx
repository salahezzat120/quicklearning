import { motion } from 'framer-motion';
import { 
  Code, 
  Palette, 
  TrendingUp, 
  Camera, 
  Music, 
  Languages, 
  Brain, 
  Briefcase,
  ArrowRight
} from 'lucide-react';

const categories = [
  { 
    name: 'Programming', 
    icon: Code, 
    courses: 150, 
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50'
  },
  { 
    name: 'Design', 
    icon: Palette, 
    courses: 98, 
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50'
  },
  { 
    name: 'Marketing', 
    icon: TrendingUp, 
    courses: 75, 
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50'
  },
  { 
    name: 'Photography', 
    icon: Camera, 
    courses: 45, 
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50'
  },
  { 
    name: 'Music', 
    icon: Music, 
    courses: 32, 
    color: 'from-purple-500 to-violet-500',
    bgColor: 'bg-purple-50'
  },
  { 
    name: 'Languages', 
    icon: Languages, 
    courses: 60, 
    color: 'from-red-500 to-pink-500',
    bgColor: 'bg-red-50'
  },
  { 
    name: 'Personal Dev', 
    icon: Brain, 
    courses: 88, 
    color: 'from-indigo-500 to-blue-500',
    bgColor: 'bg-indigo-50'
  },
  { 
    name: 'Business', 
    icon: Briefcase, 
    courses: 120, 
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-50'
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const CategoriesSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Explore Our <span className="gradient-text">Categories</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from hundreds of courses across various disciplines and start your learning journey today.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6"
        >
          {categories.map((category) => (
            <motion.a
              key={category.name}
              href="#"
              variants={item}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group glass-card-hover rounded-2xl p-6 cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl ${category.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className={`w-7 h-7 bg-gradient-to-r ${category.color} [background-clip:text] [-webkit-background-clip:text] text-transparent`} strokeWidth={2} style={{ stroke: `url(#gradient-${category.name})` }} />
                <svg width="0" height="0">
                  <defs>
                    <linearGradient id={`gradient-${category.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="currentColor" />
                      <stop offset="100%" stopColor="currentColor" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                {category.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {category.courses} Courses
              </p>
              <ArrowRight className="w-4 h-4 mt-3 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;
