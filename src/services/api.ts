import {
  Course,
  PaymentIntentResponse,
  StripeConfirmResponse,
  MpesaInitiateResponse,
  MpesaStatusResponse,
  EnrollmentRequest,
  EnrollmentResponse,
  SponsorshipApplication,
  SponsorshipApplicationResponse,
} from '@/types';
import { config } from '@/config';
import mockCourses from '@/mocks/courses.json';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class ApiService {
  private baseUrl: string;
  private useMock: boolean;

  constructor() {
    this.baseUrl = config.apiBaseUrl;
    this.useMock = config.useMockData;
  }

  private async fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
    if (this.useMock) {
      return this.mockFetch<T>(endpoint, options);
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  private async mockFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
    await delay(500 + Math.random() * 500); // Simulate network delay

    // Mock courses endpoints
    if (endpoint === '/api/courses' && options?.method !== 'POST') {
      return mockCourses as T;
    }

    if (endpoint.startsWith('/api/courses/')) {
      const courseId = endpoint.split('/').pop();
      const course = mockCourses.find(c => c.id === courseId || c.slug === courseId);
      if (!course) {
        throw new Error('Course not found');
      }
      return course as T;
    }

    // Mock Stripe payment intent
    if (endpoint === '/api/payments/stripe/create-payment-intent') {
      return {
        clientSecret: `mock_client_secret_${Date.now()}`,
        paymentIntentId: `pi_mock_${Date.now()}`,
      } as T;
    }

    // Mock Stripe confirm
    if (endpoint === '/api/payments/stripe/confirm') {
      const success = Math.random() > 0.2; // 80% success rate in mock
      return {
        status: success ? 'success' : 'failed',
        paymentIntentId: `pi_mock_${Date.now()}`,
        receipt: success ? `receipt_${Date.now()}` : undefined,
      } as T;
    }

    // Mock M-Pesa initiate
    if (endpoint === '/api/payments/mpesa/initiate') {
      return {
        transactionId: `mpesa_${Date.now()}`,
        pollToken: `token_${Date.now()}`,
        message: 'Payment request sent to your phone',
      } as T;
    }

    // Mock M-Pesa status
    if (endpoint.startsWith('/api/payments/mpesa/status')) {
      const random = Math.random();
      if (random > 0.7) {
        return {
          status: 'success',
          transactionId: `mpesa_${Date.now()}`,
          paidAmount: 10000,
          receipt: `receipt_${Date.now()}`,
          timestamp: new Date().toISOString(),
        } as T;
      } else if (random > 0.3) {
        return {
          status: 'pending',
          transactionId: `mpesa_${Date.now()}`,
        } as T;
      } else {
        return {
          status: 'failed',
          reason: 'Payment cancelled by user',
        } as T;
      }
    }

    // Mock enrollment
    if (endpoint === '/api/enroll') {
      return {
        enrollmentId: `enroll_${Date.now()}`,
        message: 'Successfully enrolled in course',
      } as T;
    }

    // Mock sponsorship application
    if (endpoint === '/api/sponsorships/apply') {
      return {
        applicationId: `sponsor_${Date.now()}`,
        message: 'Your sponsorship application has been received.',
      } as T;
    }

    throw new Error(`Mock endpoint not implemented: ${endpoint}`);
  }

  async getCourses(): Promise<Course[]> {
    return this.fetchApi<Course[]>('/api/courses');
  }

  async getCourse(courseId: string): Promise<Course> {
    return this.fetchApi<Course>(`/api/courses/${courseId}`);
  }

  async createStripePaymentIntent(
    courseId: string,
    amount: number,
    currency: string,
    fullName: string,
    email: string
  ): Promise<PaymentIntentResponse> {
    return this.fetchApi<PaymentIntentResponse>('/api/payments/stripe/create-payment-intent', {
      method: 'POST',
      body: JSON.stringify({ courseId, amount, currency, fullName, email }),
    });
  }

  async confirmStripePayment(
    paymentIntentId: string,
    paymentMethodData: any
  ): Promise<StripeConfirmResponse> {
    return this.fetchApi<StripeConfirmResponse>('/api/payments/stripe/confirm', {
      method: 'POST',
      body: JSON.stringify({ paymentIntentId, paymentMethodData }),
    });
  }

  async initiateMpesaPayment(
    courseId: string,
    phone: string,
    amount: number,
    currency: string,
    fullName: string,
    email: string
  ): Promise<MpesaInitiateResponse> {
    return this.fetchApi<MpesaInitiateResponse>('/api/payments/mpesa/initiate', {
      method: 'POST',
      body: JSON.stringify({ courseId, phone, amount, currency, fullName, email }),
    });
  }

  async getMpesaStatus(pollToken: string): Promise<MpesaStatusResponse> {
    return this.fetchApi<MpesaStatusResponse>(
      `/api/payments/mpesa/status?pollToken=${pollToken}`
    );
  }

  async enrollStudent(data: EnrollmentRequest): Promise<EnrollmentResponse> {
    return this.fetchApi<EnrollmentResponse>('/api/enroll', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async submitSponsorshipApplication(
    data: SponsorshipApplication
  ): Promise<SponsorshipApplicationResponse> {
    // In a real app, you would handle file uploads with multipart/form-data
    const { documents, ...rest } = data;
    console.log('Sponsorship application submitted with:', rest, 'and documents:', documents);

    return this.fetchApi<SponsorshipApplicationResponse>('/api/sponsorships/apply', {
      method: 'POST',
      body: JSON.stringify(rest),
    });
  }
}

export const api = new ApiService();
