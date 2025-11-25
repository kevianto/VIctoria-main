
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Course, SponsorshipApplication } from '@/types';
import coursesData from '@/mocks/courses.json';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { api } from '@/services/api';

export default function Sponsorship() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const uniqueCourses = coursesData.filter(
      (course, index, self) => index === self.findIndex((c) => c.id === course.id)
    );
    setCourses(uniqueCourses);
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const data: SponsorshipApplication = {
      fullName: formData.get('fullName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      courseId: selectedCourse,
      reason: formData.get('reason') as string,
      documents: formData.get('documents') as File,
    };

    try {
      const response = await api.submitSponsorshipApplication(data);
      toast({
        title: "Application Submitted",
        description: response.message,
      });
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-24">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Sponsorship Application</CardTitle>
          <CardDescription>Fill out the form below to apply for a sponsorship. Please be as detailed as possible.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" name="fullName" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" name="email" type="email" placeholder="john.doe@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" name="phone" placeholder="+254 712 345 678" required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="course">Course of Interest</Label>
                <Select name="course" onValueChange={setSelectedCourse} value={selectedCourse} required>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                    <SelectContent>
                        {courses.map(course => (
                            <SelectItem key={course.id} value={course.id}>{course.title}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason">Why do you deserve this sponsorship?</Label>
              <Textarea id="reason" name="reason" placeholder="Tell us about your background, financial situation, and career goals." rows={6} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="documents">Supporting Documents (Optional)</Label>
              <Input id="documents" name="documents" type="file" />
              <p className="text-sm text-muted-foreground">
                You can upload documents like transcripts, recommendation letters, etc.
              </p>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
