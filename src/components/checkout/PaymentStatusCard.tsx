import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { PaymentStatus } from '@/types';

interface PaymentStatusCardProps {
  status: PaymentStatus;
  message?: string;
  onRetry?: () => void;
}

export const PaymentStatusCard = ({ status, message, onRetry }: PaymentStatusCardProps) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          title: 'Payment Pending',
          description: message || 'Please check your phone and enter your M-Pesa PIN to complete the payment.',
          bgColor: 'bg-pending/10',
          textColor: 'text-pending',
          iconColor: 'text-pending',
        };
      case 'success':
        return {
          icon: CheckCircle2,
          title: 'Payment Successful',
          description: message || 'Your payment has been processed successfully!',
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          iconColor: 'text-success',
        };
      case 'failed':
        return {
          icon: XCircle,
          title: 'Payment Failed',
          description: message || 'Payment could not be processed. Please try again.',
          bgColor: 'bg-destructive/10',
          textColor: 'text-destructive',
          iconColor: 'text-destructive',
        };
      default:
        return {
          icon: Loader2,
          title: 'Processing',
          description: 'Please wait...',
          bgColor: 'bg-muted',
          textColor: 'text-muted-foreground',
          iconColor: 'text-muted-foreground',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;
  const isAnimating = status === 'idle' || status === 'pending';

  return (
    <Card className={config.bgColor}>
      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`${config.iconColor}`}>
            <Icon className={`h-16 w-16 ${isAnimating ? 'animate-spin' : ''}`} />
          </div>
          <div className="space-y-2">
            <h3 className={`text-xl font-semibold ${config.textColor}`}>
              {config.title}
            </h3>
            <p className="text-sm text-muted-foreground max-w-md">
              {config.description}
            </p>
          </div>
          {status === 'failed' && onRetry && (
            <Button onClick={onRetry} variant="outline">
              Try Again
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
