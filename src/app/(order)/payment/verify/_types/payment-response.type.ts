export type PaymentResponse =
    | { status: false; error: string }
    | { status: true; transID: string | null };