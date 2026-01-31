import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  Maximize, 
  SkipForward,
  SkipBack,
  Settings,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  MessageCircle,
  StickyNote,
  Download,
  BookOpen,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Navbar from '@/components/layout/Navbar';

const courseContent = [
  {
    id: 1,
    title: 'Getting Started',
    lessons: [
      { id: 1, title: 'Welcome to the Course', duration: '5:30', completed: true },
      { id: 2, title: 'Course Overview', duration: '8:15', completed: true },
      { id: 3, title: 'Setting Up Your Environment', duration: '12:45', completed: false, current: true },
    ]
  },
  {
    id: 2,
    title: 'Fundamentals',
    lessons: [
      { id: 4, title: 'Core Concepts', duration: '15:20', completed: false },
      { id: 5, title: 'Best Practices', duration: '18:00', completed: false },
      { id: 6, title: 'Hands-on Project', duration: '25:30', completed: false },
    ]
  },
  {
    id: 3,
    title: 'Advanced Topics',
    lessons: [
      { id: 7, title: 'Advanced Patterns', duration: '22:15', completed: false },
      { id: 8, title: 'Performance Optimization', duration: '19:45', completed: false },
      { id: 9, title: 'Final Project', duration: '45:00', completed: false },
    ]
  }
];

const CoursePage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2]);

  const toggleSection = (sectionId: number) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const completedLessons = courseContent.flatMap(s => s.lessons).filter(l => l.completed).length;
  const totalLessons = courseContent.flatMap(s => s.lessons).length;
  const progressPercent = (completedLessons / totalLessons) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex">
        {/* Main Content */}
        <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:mr-96' : ''}`}>
          {/* Video Player */}
          <div className="relative bg-foreground aspect-video">
            {/* Video placeholder */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-teal-900 to-foreground">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-20 h-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-glow"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 text-primary-foreground" />
                ) : (
                  <Play className="w-8 h-8 text-primary-foreground ml-1" />
                )}
              </motion.button>
            </div>

            {/* Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              {/* Progress bar */}
              <div className="relative h-1 bg-white/30 rounded-full mb-4 cursor-pointer group">
                <div className="absolute left-0 top-0 h-full w-1/3 bg-accent rounded-full" />
                <div className="absolute top-1/2 -translate-y-1/2 left-1/3 w-3 h-3 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <button className="hover:text-accent transition-colors">
                    <SkipBack className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="hover:text-accent transition-colors"
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </button>
                  <button className="hover:text-accent transition-colors">
                    <SkipForward className="w-5 h-5" />
                  </button>
                  <button className="hover:text-accent transition-colors">
                    <Volume2 className="w-5 h-5" />
                  </button>
                  <span className="text-sm ml-2">3:45 / 12:45</span>
                </div>
                <div className="flex items-center gap-3">
                  <button className="hover:text-accent transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button className="hover:text-accent transition-colors">
                    <Maximize className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar toggle for mobile */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="absolute top-4 right-4 lg:hidden p-2 rounded-lg bg-white/20 backdrop-blur-sm text-white"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Content Tabs */}
          <div className="container py-8">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0 gap-8">
                {[
                  { value: 'overview', label: 'Overview', icon: FileText },
                  { value: 'qa', label: 'Q&A', icon: MessageCircle },
                  { value: 'notes', label: 'Notes', icon: StickyNote },
                  { value: 'resources', label: 'Resources', icon: Download },
                ].map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="flex items-center gap-2 pb-4 px-0 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary font-medium"
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="overview" className="mt-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                    Setting Up Your Environment
                  </h1>
                  <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-teal-500 flex items-center justify-center text-xs font-bold text-primary-foreground">
                        AR
                      </div>
                      <span>Ahmed Al-Rashid</span>
                    </div>
                    <span>•</span>
                    <span>Section 1, Lecture 3</span>
                  </div>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-muted-foreground leading-relaxed">
                      In this lesson, you'll learn how to set up your development environment from scratch. We'll cover installing the necessary tools, configuring your editor, and ensuring everything works together seamlessly.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      By the end of this lesson, you'll have a fully functional development setup ready for building modern web applications. This foundation will serve you throughout the rest of the course.
                    </p>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="qa" className="mt-8">
                <div className="text-center py-12">
                  <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Questions & Answers</h3>
                  <p className="text-muted-foreground">Ask questions about this lesson and get help from the instructor and community.</p>
                  <Button className="mt-4">Ask a Question</Button>
                </div>
              </TabsContent>

              <TabsContent value="notes" className="mt-8">
                <div className="text-center py-12">
                  <StickyNote className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Your Notes</h3>
                  <p className="text-muted-foreground">Take notes while watching the video. They'll be saved automatically.</p>
                  <Button className="mt-4">Create a Note</Button>
                </div>
              </TabsContent>

              <TabsContent value="resources" className="mt-8">
                <div className="space-y-4">
                  {[
                    { name: 'Starter Files.zip', size: '2.4 MB' },
                    { name: 'Environment Setup Guide.pdf', size: '1.1 MB' },
                    { name: 'Cheat Sheet.pdf', size: '456 KB' },
                  ].map((file, index) => (
                    <motion.div
                      key={file.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 glass-card rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <Download className="w-5 h-5 text-primary" />
                        <div>
                          <div className="font-medium">{file.name}</div>
                          <div className="text-sm text-muted-foreground">{file.size}</div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Download</Button>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Sidebar - Course Content */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-full lg:w-96 bg-card border-l border-border z-40 overflow-hidden lg:top-20"
            >
              {/* Header */}
              <div className="p-4 border-b border-border bg-secondary/30">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Course Content</h3>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="lg:hidden p-1 hover:bg-secondary rounded"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{completedLessons}/{totalLessons} lessons</span>
                  <Progress value={progressPercent} className="flex-1 h-2" />
                  <span>{Math.round(progressPercent)}%</span>
                </div>
              </div>

              {/* Lessons List */}
              <div className="overflow-y-auto h-[calc(100%-120px)]">
                {courseContent.map((section) => (
                  <div key={section.id} className="border-b border-border">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <BookOpen className="w-4 h-4 text-primary" />
                        <span className="font-medium text-foreground">{section.title}</span>
                      </div>
                      {expandedSections.includes(section.id) ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>

                    <AnimatePresence>
                      {expandedSections.includes(section.id) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          {section.lessons.map((lesson) => (
                            <a
                              key={lesson.id}
                              href="#"
                              className={`flex items-center gap-3 px-4 py-3 pl-12 hover:bg-secondary/50 transition-colors ${
                                lesson.current ? 'bg-primary/10 border-l-2 border-primary' : ''
                              }`}
                            >
                              {lesson.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                              ) : lesson.current ? (
                                <Play className="w-5 h-5 text-primary flex-shrink-0 fill-primary" />
                              ) : (
                                <Circle className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                              )}
                              <div className="flex-1 min-w-0">
                                <div className={`text-sm truncate ${lesson.current ? 'font-medium text-primary' : 'text-foreground'}`}>
                                  {lesson.title}
                                </div>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                                <Clock className="w-3 h-3" />
                                {lesson.duration}
                              </div>
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Sidebar toggle button - Desktop */}
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="hidden lg:flex fixed right-4 top-24 items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg shadow-lg hover:bg-teal-700 transition-colors"
          >
            <Menu className="w-4 h-4" />
            Course Content
          </button>
        )}
      </div>
    </div>
  );
};

export default CoursePage;