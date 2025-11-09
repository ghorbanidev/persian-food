import { Suspense } from "react";
import PaymentVerify from "./components/payment-verify-component";

export default function PaymentVerifyPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PaymentVerify />
        </Suspense>
    )
}
