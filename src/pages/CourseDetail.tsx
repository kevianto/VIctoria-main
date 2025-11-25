import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Loading } from '@/components/Loading';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, Clock, BookOpen, ArrowLeft, CreditCard } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function CourseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { data: course, isLoading, error } = useQuery({
    queryKey: ['course', slug],
    queryFn: () => api.getCourse(slug!),
    enabled: !!slug,
  });

  if (isLoading) {
    return <Loading message="Loading course details..." fullScreen />;
  }

  if (error || !course) {
    return (
      <div className="container py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Course not found or failed to load. Please try again.
          </AlertDescription>
        </Alert>
        <Button asChild variant="outline" className="mt-4">
          <Link to="/courses">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Link>
        </Button>
      </div>
    );
  }

  const depositAmount = course.price * 0.2;

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-5xl">
        <Button
          variant="ghost"
          onClick={() => navigate('/courses')}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Courses
        </Button>

        <div className="space-y-8">
          {/* Course Header */}
          <div className="space-y-4">
            {course.thumbnail && (
              <div className="aspect-video w-full overflow-hidden rounded-lg">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <Badge>{course.category}</Badge>
                <h1 className="text-4xl md:text-5xl font-bold">{course.title}</h1>
                <p className="text-xl text-muted-foreground">
                  {course.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                <span>{course.units.length} units</span>
              </div>
            </div>
          </div>

          {/* Course Content */}
          <Card>
            <CardHeader>
              <CardTitle>Course Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {course.description}
              </p>
            </CardContent>
          </Card>

          {/* Units */}
          <Card>
            <CardHeader>
              <CardTitle>Course Units</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {course.units.map((unit, index) => (
                  <div
                    key={unit.code}
                    className="flex items-start gap-3 p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <Badge variant="outline" className="mt-0.5">
                      {index + 1}
                    </Badge>
                    <div className="flex-1">
                      <h4 className="font-semibold">{unit.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {unit.code}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pricing & Enrollment */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">
                      {course.currency} {course.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground">full price</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <CreditCard className="inline h-4 w-4 mr-1" />
                    Pay just {course.currency} {depositAmount.toLocaleString()} (20%) to enroll
                  </p>
                  {course.howToEnrollNotes && (
                    <p className="text-xs text-muted-foreground italic">
                      {course.howToEnrollNotes}
                    </p>
                  )}
                </div>

                <Button
                  size="lg"
                  className="w-full md:w-auto"
                  onClick={() => navigate(`/checkout/${course.id}`)}
                >
                  Enroll Now — Pay 20%
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
