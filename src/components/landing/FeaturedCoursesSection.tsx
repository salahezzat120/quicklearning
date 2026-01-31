import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const courses = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp 2024',
    instructor: 'Ahmed Al-Rashid',
    avatar: 'AR',
    rating: 4.9,
    students: 12500,
    duration: '52 hours',
    price: 89.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=225&fit=crop',
    category: 'Programming',
    bestseller: true,
  },
  {
    id: 2,
    title: 'UI/UX Design Masterclass: Figma & Adobe XD',
    instructor: 'Sara Mansour',
    avatar: 'SM',
    rating: 4.8,
    students: 8900,
    duration: '38 hours',
    price: 74.99,
    originalPrice: 149.99,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=225&fit=crop',
    category: 'Design',
    bestseller: false,
  },
  {
    id: 3,
    title: 'Digital Marketing: Complete Strategy Guide',
    instructor: 'Omar Khalil',
    avatar: 'OK',
    rating: 4.7,
    students: 15200,
    duration: '28 hours',
    price: 59.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop',
    category: 'Marketing',
    bestseller: true,
  },
  {
    id: 4,
    title: 'Arabic Calligraphy: From Basics to Mastery',
    instructor: 'Fatima Al-Hassan',
    avatar: 'FA',
    rating: 4.9,
    students: 4300,
    duration: '24 hours',
    price: 49.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1528459199957-0ff28496a7f6?w=400&h=225&fit=crop',
    category: 'Art',
    bestseller: false,
  },
  {
    id: 5,
    title: 'Python for Data Science & Machine Learning',
    instructor: 'Youssef Nader',
    avatar: 'YN',
    rating: 4.8,
    students: 18700,
    duration: '45 hours',
    price: 94.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=225&fit=crop',
    category: 'Programming',
    bestseller: true,
  },
];

const FeaturedCoursesSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-secondary/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Featured <span className="gradient-text-accent">Courses</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Handpicked courses from our top instructors to accelerate your career.
            </p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" size="icon" onClick={() => scroll('left')} className="rounded-full">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scroll('right')} className="rounded-full">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory -mx-4 px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="flex-shrink-0 w-[300px] lg:w-[320px] snap-start"
            >
              <div className="glass-card-hover rounded-2xl overflow-hidden group">
                {/* Thumbnail */}
                <div className="relative overflow-hidden">
                  <img 
                    src={course.image}
                    alt={course.title}
                    className="w-full h-44 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {course.bestseller && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full">
                      Bestseller
                    </span>
                  )}
                  <span className="absolute top-3 right-3 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full backdrop-blur-sm">
                    {course.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-foreground line-clamp-2 mb-3 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>

                  {/* Instructor */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-xs font-bold text-primary-foreground">
                      {course.avatar}
                    </div>
                    <span className="text-sm text-muted-foreground">{course.instructor}</span>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-accent">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-semibold">{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{(course.students / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-foreground">${course.price}</span>
                    <span className="text-sm text-muted-foreground line-through">${course.originalPrice}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCoursesSection;
