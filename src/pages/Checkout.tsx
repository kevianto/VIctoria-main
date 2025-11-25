import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/services/api';
import { config } from '@/config';
import { Loading } from '@/components/Loading';
import { PaymentMethodSelector } from '@/components/checkout/PaymentMethodSelector';
import { MpesaPaymentForm } from '@/components/checkout/MpesaPaymentForm';
import { StripePaymentForm } from '@/components/checkout/StripePaymentForm';
import { PaymentStatusCard } from '@/components/checkout/PaymentStatusCard';
import { StudentInfoForm } from '@/components/checkout/StudentInfoForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { PaymentMethod, PaymentStatus } from '@/types';
import { toast } from 'sonner';

export default function Checkout() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('stripe');
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('idle');
  const [paymentData, setPaymentData] = useState<any>(null);
  const [pollToken, setPollToken] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [studentInfo, setStudentInfo] = useState<{ fullName: string; email: string } | null>(null);

  const { data: course, isLoading } = useQuery({
    queryKey: ['course', courseId],
    queryFn: () => api.getCourse(courseId!),
    enabled: !!courseId,
  });

  const stripeMutation = useMutation({
    mutationFn: () =>
      api.createStripePaymentIntent(
        courseId!,
        course!.price * 0.2,
        course!.currency,
        studentInfo!.fullName,
        studentInfo!.email,
      ),
    onSuccess: async (data) => {
      setPaymentData(data);
      setPaymentStatus('pending');
      // Simulate payment processing
      setTimeout(async () => {
        try {
          const confirmResult = await api.confirmStripePayment(data.paymentIntentId, {});
          if (confirmResult.status === 'success') {
            setPaymentStatus('success');
            setPaymentData(confirmResult);
            enrollMutation.mutate(studentInfo!.email);
          } else {
            setPaymentStatus('failed');
            setStatusMessage('Payment was not completed');
          }
        } catch (error) {
          setPaymentStatus('failed');
          setStatusMessage('Payment confirmation failed');
        }
      }, 2000);
    },
    onError: (error: any) => {
      setPaymentStatus('failed');
      setStatusMessage(error.message);
      toast.error('Payment failed', { description: error.message });
    },
  });

  const mpesaMutation = useMutation({
    mutationFn: (phone: string) =>
      api.initiateMpesaPayment(
        courseId!,
        phone,
        course!.price * 0.2,
        course!.currency,
        studentInfo!.fullName,
        studentInfo!.email
      ),
    onSuccess: (data) => {
      setPaymentStatus('pending');
      setPollToken(data.pollToken);
      setStatusMessage(data.message);
      toast.info('Payment request sent', {
        description: 'Please check your phone to complete payment',
      });
    },
    onError: (error: any) => {
      setPaymentStatus('failed');
      setStatusMessage(error.message);
      toast.error('Payment initiation failed', { description: error.message });
    },
  });

  const enrollMutation = useMutation({
    mutationFn: (email: string) =>
      api.enrollStudent({
        courseId: courseId!,
        payment: {
          method: paymentMethod,
          paymentIntentId: paymentData?.paymentIntentId,
          transactionId: paymentData?.transactionId,
          receipt: paymentData?.receipt,
          amount: course!.price * 0.2,
        },
        email,
      }),
    onSuccess: (data) => {
      toast.success('Enrollment successful!', {
        description: 'Check your email for course access details',
      });
      navigate(`/thank-you?enrollmentId=${data.enrollmentId}`);
    },
    onError: (error: any) => {
      toast.error('Enrollment failed', { description: error.message });
    },
  });

  // Poll M-Pesa status
  useEffect(() => {
    if (!pollToken || paymentStatus !== 'pending') return;

    const pollInterval = setInterval(async () => {
      try {
        const status = await api.getMpesaStatus(pollToken);
        
        if (status.status === 'success') {
          setPaymentStatus('success');
          setPaymentData(status);
          clearInterval(pollInterval);
          enrollMutation.mutate(studentInfo!.email);
          toast.success('Payment successful!');
        } else if (status.status === 'failed') {
          setPaymentStatus('failed');
          setStatusMessage(status.reason || 'Payment failed');
          clearInterval(pollInterval);
        }
      } catch (error: any) {
        console.error('Polling error:', error);
      }
    }, config.mpesaPollInterval);

    const timeout = setTimeout(() => {
      if (paymentStatus === 'pending') {
        setPaymentStatus('failed');
        setStatusMessage('Payment timeout. Please try again.');
        clearInterval(pollInterval);
      }
    }, config.mpesaPollTimeout);

    return () => {
      clearInterval(pollInterval);
      clearTimeout(timeout);
    };
  }, [pollToken, paymentStatus, enrollMutation, studentInfo]);

  if (isLoading) {
    return <Loading message="Loading checkout..." fullScreen />;
  }

  if (!course) {
    return (
      <div className="container py-12">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Course not found</AlertDescription>
        </Alert>
      </div>
    );
  }

  const depositAmount = course.price * 0.2;
  const isProcessing =
    stripeMutation.isPending ||
    mpesaMutation.isPending ||
    enrollMutation.isPending ||
    paymentStatus === 'pending';

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-2xl">
        <Button
          variant="ghost"
          onClick={() => navigate(`/courses/${course.slug}`)}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Course
        </Button>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Checkout</h1>
            <p className="text-muted-foreground">
              Complete your enrollment for {course.title}
            </p>
          </div>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Course</span>
                <span className="font-medium">{course.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Full Price</span>
                <span>{course.currency} {course.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold border-t pt-4">
                <span>Deposit (20%)</span>
                <span className="text-primary">
                  {course.currency} {depositAmount.toLocaleString()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Payment Status or Form */}
          {paymentStatus !== 'idle' ? (
            <PaymentStatusCard
              status={paymentStatus}
              message={statusMessage}
              onRetry={() => {
                setPaymentStatus('idle');
                setPaymentData(null);
                setPollToken(null);
                setStatusMessage('');
              }}
            />
          ) : !studentInfo ? (
            <Card>
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
              </CardHeader>
              <CardContent>
                <StudentInfoForm
                  onSubmit={(data) => setStudentInfo(data)}
                  isSubmitting={isProcessing}
                />
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <PaymentMethodSelector
                  selectedMethod={paymentMethod}
                  onMethodChange={setPaymentMethod}
                />

                {paymentMethod === 'mpesa' ? (
                  <MpesaPaymentForm
                    onSubmit={(phone) => mpesaMutation.mutate(phone)}
                    isProcessing={isProcessing}
                  />
                ) : (
                  <StripePaymentForm
                    onSubmit={() => stripeMutation.mutate()}
                    isProcessing={isProcessing}
                  />
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
