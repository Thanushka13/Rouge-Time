import { CheckCircle2 } from 'lucide-react';

interface ConfirmationScreenProps {
  orderId: string;
  onContinue: () => void;
}

export default function ConfirmationScreen({ orderId, onContinue }: ConfirmationScreenProps) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-8 py-24 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
        <CheckCircle2 size={40} className="text-green-600" />
      </div>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-neutral-950">
        Order confirmed
      </h1>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
        Thank you. Your timepiece is being prepared and you will receive a confirmation email with
        tracking details shortly.
      </p>
      <div className="mt-6 rounded-2xl border border-neutral-200 bg-white px-6 py-4">
        <p className="text-[11px] uppercase tracking-widest text-neutral-400">Order number</p>
        <p className="mt-1 font-mono text-sm font-semibold text-neutral-950">
          {orderId.slice(0, 8).toUpperCase()}
        </p>
      </div>
      <button
        onClick={onContinue}
        className="mt-8 rounded-full bg-red-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
      >
        Continue shopping
      </button>
    </div>
  );
}
