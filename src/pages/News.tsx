import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function News() {
  const newsArticles = [
    {
      id: 1,
      category: 'Announcement',
      title: 'New Computer Science Program Launches This Fall',
      excerpt: 'We are excited to announce the launch of our enhanced Computer Science Fundamentals program, featuring updated curriculum and industry partnerships.',
      date: '2024-03-15',
      readTime: '3 min read',
      image: '/images/news-1.jpg',
    },
    {
      id: 2,
      category: 'Achievement',
      title: 'VUA Students Win National Coding Competition',
      excerpt: 'A team of our students secured first place in the East Africa Coding Challenge, showcasing exceptional problem-solving skills.',
      date: '2024-03-10',
      readTime: '4 min read',
      image: '/images/news-2.jpg',
    },
    {
      id: 3,
      category: 'Partnership',
      title: 'Strategic Partnership with Leading Tech Companies',
      excerpt: 'Victoria University partners with major technology firms to provide students with internship opportunities and real-world project experience.',
      date: '2024-03-05',
      readTime: '5 min read',
      image: '/images/news-3.jpg',
    },
    {
      id: 4,
      category: 'Event',
      title: 'Annual Tech Summit 2024: Registration Now Open',
      excerpt: 'Join us for our flagship technology summit featuring keynote speakers, workshops, and networking opportunities with industry leaders.',
      date: '2024-02-28',
      readTime: '2 min read',
      image: '/images/news-4.jpg',
    },
    {
      id: 5,
      category: 'Research',
      title: 'Faculty Publishes Groundbreaking AI Research',
      excerpt: 'Our research team has published findings on machine learning applications in African healthcare systems, garnering international attention.',
      date: '2024-02-20',
      readTime: '6 min read',
      image: '/images/news-5.jpg',
    },
    {
      id: 6,
      category: 'Community',
      title: 'VUA Launches Scholarship Program for Underserved Communities',
      excerpt: 'New scholarship initiative aims to provide free education to 100 students from underserved communities across East Africa.',
      date: '2024-02-15',
      readTime: '4 min read',
      image: '/images/news-6.jpg',
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Announcement: 'bg-primary/10 text-primary',
      Achievement: 'bg-success/10 text-success',
      Partnership: 'bg-accent/10 text-accent',
      Event: 'bg-warning/10 text-warning-foreground',
      Research: 'bg-pending/10 text-pending',
      Community: 'bg-secondary/10 text-secondary-foreground',
    };
    return colors[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background -z-10" />
        
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Latest <span className="gradient-text">News & Updates</span>
            </h1>
            
            <p className="text-xl text-muted-foreground">
              Stay informed about the latest developments, achievements, and events 
              at Victoria University of Africa.
            </p>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsArticles.map((article) => (
              <Card key={article.id} className="h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                {article.image && (
                  <div className="aspect-video w-full overflow-hidden rounded-t-lg bg-muted">
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                      <span className="text-muted-foreground text-sm">News Image</span>
                    </div>
                  </div>
                )}
                
                <CardHeader className="flex-1">
                  <Badge className={`w-fit mb-2 ${getCategoryColor(article.category)}`}>
                    {article.category}
                  </Badge>
                  
                  <h3 className="text-xl font-bold leading-tight line-clamp-2">
                    {article.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-3 mt-2">
                    {article.excerpt}
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <Button variant="ghost" className="w-full group">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container max-w-3xl">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6 text-center space-y-4">
              <h2 className="text-3xl font-bold">Stay Updated</h2>
              <p className="text-muted-foreground">
                Subscribe to our newsletter to receive the latest news, course updates, 
                and exclusive offers directly in your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-4">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1"
                />
                <Button>Subscribe</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
