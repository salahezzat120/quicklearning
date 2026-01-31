import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Layla Al-Hashimi',
    role: 'Software Engineer at Google',
    avatar: 'LA',
    content: 'TEQYO transformed my career. The web development courses gave me the skills I needed to land my dream job at a top tech company.',
    rating: 5,
    featured: true,
  },
  {
    id: 2,
    name: 'Mohammed Youssef',
    role: 'Freelance Designer',
    avatar: 'MY',
    content: 'The UI/UX design courses are incredibly comprehensive. I went from zero knowledge to running my own design agency.',
    rating: 5,
    featured: false,
  },
  {
    id: 3,
    name: 'Nour El-Din',
    role: 'Marketing Manager',
    avatar: 'NE',
    content: 'Best investment I ever made. The digital marketing courses helped me double our company\'s online presence.',
    rating: 5,
    featured: false,
  },
  {
    id: 4,
    name: 'Rania Kabir',
    role: 'Data Analyst',
    avatar: 'RK',
    content: 'The Python and data science courses are world-class. Clear explanations, great projects, and excellent support from instructors.',
    rating: 5,
    featured: true,
  },
  {
    id: 5,
    name: 'Hassan Al-Farsi',
    role: 'Entrepreneur',
    avatar: 'HA',
    content: 'I\'ve tried many platforms, but TEQYO stands out for its quality content and the relevance to our regional market.',
    rating: 5,
    featured: false,
  },
  {
    id: 6,
    name: 'Aisha Mahmoud',
    role: 'Product Manager',
    avatar: 'AM',
    content: 'Learning Arabic alongside tech skills is amazing. Perfect for professionals in the Middle East who want bilingual content.',
    rating: 5,
    featured: false,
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

const TestimonialsSection = () => {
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
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hear from our students who have transformed their careers with TEQYO.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={item}
              className={`break-inside-avoid glass-card-hover rounded-2xl p-6 ${
                testimonial.featured ? 'border-2 border-accent/30' : ''
              }`}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-current" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold ${
                  testimonial.featured 
                    ? 'bg-gradient-to-br from-accent to-orange-400 text-accent-foreground' 
                    : 'bg-gradient-to-br from-primary to-teal-500 text-primary-foreground'
                }`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
