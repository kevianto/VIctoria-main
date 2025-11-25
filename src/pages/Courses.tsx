import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { CourseCard } from '@/components/course/CourseCard';
import { Loading } from '@/components/Loading';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Course } from '@/types';

export default function Courses() {
  const { data: courses, isLoading, error } = useQuery({
    queryKey: ['courses'],
    queryFn: () => api.getCourses(),
  });

  if (isLoading) {
    return <Loading message="Loading courses..." fullScreen />;
  }

  if (error) {
    return (
      <div className="container py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load courses. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const groupedCourses = courses?.reduce((acc, course) => {
    const category = course.category || 'Uncategorized';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(course);
    return acc;
  }, {} as Record<string, Course[]>);

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Courses
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our selection of professionally designed courses. 
            Start with just a 20% deposit and begin your learning journey today.
          </p>
        </div>

        <div className="space-y-12">
          {groupedCourses && Object.entries(groupedCourses).map(([category, courses]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold mb-6">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {courses?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No courses available at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
