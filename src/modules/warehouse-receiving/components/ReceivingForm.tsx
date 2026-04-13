import { FormEvent, useState } from 'react';
import type { ReceivingOrder } from '../types/receiving';

interface ReceivingFormProps {
  onSubmit: (order: Omit<ReceivingOrder, 'id' | 'status'>) => void;
}

export function ReceivingForm({ onSubmit }: ReceivingFormProps) {
  const [supplier, setSupplier] = useState('');
  const [itemCount, setItemCount] = useState(1);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({
      supplier: supplier.trim() || 'Unnamed Supplier',
      items: Array.from({ length: itemCount }, (_, index) => ({
        sku: `SKU-${index + 1}`,
        quantity: 1
      }))
    });
    setSupplier('');
    setItemCount(1);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">New Receiving Order</h3>
      <p className="mt-2 text-slate-600">Create a new warehouse receiving record.</p>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Supplier</span>
          <input
            value={supplier}
            onChange={(event) => setSupplier(event.target.value)}
            placeholder="Supplier name"
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Item count</span>
          <input
            type="number"
            min={1}
            value={itemCount}
            onChange={(event) => setItemCount(Number(event.target.value) || 1)}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        Add Receiving Order
      </button>
    </form>
  );
}
