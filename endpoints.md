---
noteId: "969e4170c91711f0a69089e4bddf3cb8"
tags: []

---

### Course Endpoints

*   **`GET /api/courses`**:
    *   **Description**: Retrieves a list of all available courses. The `units` for each course are included in the response.
    *   **Response Body**: `Course[]`

*   **`GET /api/courses/:courseId`**:
    *   **Description**: Retrieves a single course by its ID or slug. The `units` for the course are included in the response.
    *   **URL Parameters**:
        *   `courseId` (string): The ID or slug of the course.
    *   **Response Body**: `Course`

### Payment Endpoints

*   **`POST /api/payments/stripe/create-payment-intent`**:
    *   **Description**: Creates a Stripe payment intent to initiate a payment.
    *   **Request Body**:
        *   `courseId` (string)
        *   `amount` (number)
        *   `currency` (string)
        *   `fullName` (string)
        *   `email` (string)
    *   **Response Body**: `PaymentIntentResponse`

*   **`POST /api/payments/stripe/confirm`**:
    *   **Description**: Confirms a Stripe payment after the user has completed the payment on the client-side.
    *   **Request Body**:
        *   `paymentIntentId` (string)
        *   `paymentMethodData` (any)
    *   **Response Body**: `StripeConfirmResponse`

*   **`POST /api/payments/mpesa/initiate`**:
    *   **Description**: Initiates an M-Pesa payment request.
    *   **Request Body**:
        *   `courseId` (string)
        *   `phone` (string)
        *   `amount` (number)
        *   `currency` (string)
        *   `fullName` (string)
        *   `email` (string)
    *   **Response Body**: `MpesaInitiateResponse`

*   **`GET /api/payments/mpesa/status`**:
    *   **Description**: Retrieves the status of an M-Pesa payment.
    *   **Query Parameters**:
        *   `pollToken` (string): The token used to poll for the payment status.
    *   **Response Body**: `MpesaStatusResponse`

### Enrollment Endpoint

*   **`POST /api/enroll`**:
    *   **Description**: Enrolls a student in a course after a successful payment.
    *   **Request Body**: `EnrollmentRequest`
    *   **Response Body**: `EnrollmentResponse`
