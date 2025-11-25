
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Award, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Mhome from '@/assets/mhome.JPG';

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: 'Quality Education',
      description: 'Learn from industry experts with real-world experience',
    },
    {
      icon: Award,
      title: 'Recognized Certificates',
      description: 'Earn certificates valued by employers worldwide',
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Join a vibrant community of learners and mentors',
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Build skills that accelerate your career progression',
    },
  ];

  return (
    <div className="min-h-screen font-body">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-48 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${Mhome})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight font-heading text-white">
              Transform Your Future with
              <span className="block mt-2">
                Victoria International University of Africa (VIU)
              </span>
            </h1>
            <p className="text-xl text-neutral-200 max-w-2xl mx-auto">
              Access world-class education with flexible payment options. Pay
              just 20% upfront and start learning today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link to="/courses">
                  Browse Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-base bg-transparent text-white hover:bg-white hover:text-primary"
              >
                <Link to="/about">Learn More</Link>

              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-heading">
              Why Choose VIU?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing accessible, high-quality education that empowers you to achieve your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="border-none shadow-md">
                  <CardContent className="pt-6 text-center space-y-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-lg font-heading">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-90" />
            <CardContent className="relative py-16 text-center text-primary-foreground space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-heading">
                Ready to Start Learning?
              </h2>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                Join thousands of students who have already transformed their careers with VIU.
              </p>
              <Button asChild size="lg" variant="secondary" className="text-base">
                <Link to="/courses">
                  Explore Our Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
