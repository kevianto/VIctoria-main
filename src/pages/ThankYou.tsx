import { useSearchParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Mail, ArrowRight, Home } from 'lucide-react';

export default function ThankYou() {
  const [searchParams] = useSearchParams();
  const enrollmentId = searchParams.get('enrollmentId');

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="container max-w-2xl">
        <Card className="border-success/20 bg-success/5">
          <CardContent className="pt-12 pb-12 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10">
              <CheckCircle2 className="h-12 w-12 text-success" />
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-bold">Thank You!</h1>
              <p className="text-xl text-muted-foreground">
                Your enrollment has been confirmed
              </p>
            </div>

            {enrollmentId && (
              <div className="bg-background rounded-lg p-4 border border-border">
                <p className="text-sm text-muted-foreground mb-1">
                  Enrollment ID
                </p>
                <p className="font-mono text-sm font-semibold">
                  {enrollmentId}
                </p>
              </div>
            )}

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3 text-left">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Check Your Email</h3>
                  <p className="text-sm text-muted-foreground">
                    We've sent you a confirmation email with course access details
                    and next steps. Please check your inbox.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-6">
              <Button asChild variant="default" className="flex-1">
                <Link to="/courses">
                  Browse More Courses
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link to="/">
                  <Home className="mr-2 h-4 w-4" />
                  Go Home
                </Link>
              </Button>
            </div>

            <p className="text-xs text-muted-foreground pt-4">
              If you have any questions, please contact us at{' '}
              <a
                href="mailto:support@vua.ac.ke"
                className="text-primary hover:underline"
              >
                support@vua.ac.ke
              </a>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
