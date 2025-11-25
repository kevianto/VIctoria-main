import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Smartphone } from 'lucide-react';
import { PaymentMethod } from '@/types';

interface PaymentMethodSelectorProps {
  selectedMethod: PaymentMethod;
  onMethodChange: (method: PaymentMethod) => void;
}

export const PaymentMethodSelector = ({
  selectedMethod,
  onMethodChange,
}: PaymentMethodSelectorProps) => {
  return (
    <div className="space-y-3">
      <Label>Select Payment Method</Label>
      <RadioGroup
        value={selectedMethod}
        onValueChange={(value) => onMethodChange(value as PaymentMethod)}
      >
        <Card className={selectedMethod === 'stripe' ? 'border-primary' : ''}>
          <CardContent className="flex items-center gap-3 p-4">
            <RadioGroupItem value="stripe" id="stripe" />
            <Label htmlFor="stripe" className="flex items-center gap-2 cursor-pointer flex-1">
              <CreditCard className="h-5 w-5" />
              <div>
                <div className="font-semibold">Credit/Debit Card</div>
                <div className="text-xs text-muted-foreground">
                  Pay securely with Stripe
                </div>
              </div>
            </Label>
          </CardContent>
        </Card>

        <Card className={selectedMethod === 'mpesa' ? 'border-primary' : ''}>
          <CardContent className="flex items-center gap-3 p-4">
            <RadioGroupItem value="mpesa" id="mpesa" />
            <Label htmlFor="mpesa" className="flex items-center gap-2 cursor-pointer flex-1">
              <Smartphone className="h-5 w-5" />
              <div>
                <div className="font-semibold">M-Pesa</div>
                <div className="text-xs text-muted-foreground">
                  Pay via mobile money
                </div>
              </div>
            </Label>
          </CardContent>
        </Card>
      </RadioGroup>
    </div>
  );
};
