import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Users, Award, Globe } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: GraduationCap,
      title: 'Excellence in Education',
      description: 'We are committed to providing world-class education that meets international standards and prepares students for global opportunities.',
    },
    {
      icon: Users,
      title: 'Student-Centered',
      description: 'Our students are at the heart of everything we do. We provide personalized support and flexible learning options to ensure every student succeeds.',
    },
    {
      icon: Award,
      title: 'Industry Recognition',
      description: 'Our programs are designed in collaboration with industry experts to ensure graduates have the skills employers are looking for.',
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'We prepare students to thrive in a globalized world with diverse perspectives, international partnerships, and cultural awareness.',
    },
  ];

  const stats = [
    { value: '10,000+', label: 'Students Enrolled' },
    { value: '50+', label: 'Expert Instructors' },
    { value: '100+', label: 'Courses Available' },
    { value: '95%', label: 'Graduate Success Rate' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background -z-10" />
        
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              About <span className="gradient-text">Victoria University</span>
            </h1>
            
            <p className="text-xl text-muted-foreground">
              Empowering Africa's next generation of leaders through accessible, 
              quality education and innovative learning experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container max-w-4xl">
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Victoria University of Africa is dedicated to transforming lives through education. 
                We provide accessible, affordable, and high-quality learning opportunities that empower 
                students to achieve their dreams and contribute meaningfully to society.
              </p>
            </div>

            <div className="text-center pt-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                To be the leading institution for innovative, student-centered education in Africa, 
                recognized globally for academic excellence, research impact, and the success of our graduates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape the learning experience we provide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="border-none shadow-md">
                  <CardContent className="pt-6 space-y-3">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-xl">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect our commitment to educational excellence and student success.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-none shadow-md">
                <CardContent className="pt-6 text-center space-y-2">
                  <div className="text-4xl md:text-5xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Our Story</h2>
            
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p className="leading-relaxed">
                Founded with a vision to make quality education accessible to all, Victoria University 
                of Africa has grown from a small institution to a leading center of learning excellence. 
                Our journey began with a simple belief: that education is the key to unlocking human potential 
                and driving positive change in communities.
              </p>
              
              <p className="leading-relaxed">
                Today, we serve thousands of students across multiple disciplines, offering flexible payment 
                options and innovative online learning experiences. Our faculty comprises experienced educators 
                and industry professionals who bring real-world expertise to the classroom.
              </p>
              
              <p className="leading-relaxed">
                We continue to evolve, embracing new technologies and pedagogical approaches while staying 
                true to our core mission: empowering students to achieve their full potential and become 
                leaders in their chosen fields.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
