
export interface CourseUnit {
  code: string;
  title: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  price: number;
  currency: string;
  duration: string;
  units: CourseUnit[];
  thumbnail?: string;
  howToEnrollNotes?: string;
  category: string;
}

export interface PaymentIntentResponse {
  clientSecret: string;
  paymentIntentId: string;
}

export interface StripeConfirmResponse {
  status: 'success' | 'pending' | 'failed';
  paymentIntentId: string;
  receipt?: string;
}

export interface MpesaInitiateResponse {
  transactionId: string;
  pollToken: string;
  message: string;
}

export interface MpesaStatusResponse {
  status: 'pending' | 'success' | 'failed';
  transactionId?: string;
  paidAmount?: number;
  receipt?: string;
  reason?: string;
  timestamp?: string;
}

export interface EnrollmentRequest {
  courseId: string;
  payment: {
    method: 'stripe' | 'mpesa';
    paymentIntentId?: string;
    transactionId?: string;
    receipt?: string;
    amount: number;
  };
  email: string;
  fullName: string;
}

export interface EnrollmentResponse {
  enrollmentId: string;
  message: string;
}

export type PaymentMethod = 'stripe' | 'mpesa';

export type PaymentStatus = 'idle' | 'pending' | 'success' | 'failed';

export interface SponsorshipApplication {
  fullName: string;
  email: string;
  phone: string;
  courseId: string;
  reason: string;
  documents?: File;
}

export interface SponsorshipApplicationResponse {
  applicationId: string;
  message: string;
}
