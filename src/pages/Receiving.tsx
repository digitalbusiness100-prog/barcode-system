import { FormEvent, useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

interface IncomingScan {
  id: string;
  sku: string;
  status: 'pending' | 'confirmed' | 'rejected';
  quantity: number;
  location: string | null;
  size: string | null;
  color: string | null;
  created_at: string;
}

export function Receiving() {
  // SKU clears after each submit; Size + Color are sticky
  const [sku, setSku] = useState('');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [scans, setScans] = useState<IncomingScan[]>([]);
  const [isLoadingScans, setIsLoadingScans] = useState(true);
  const [scansError, setScansError] = useState<string | null>(null);

  const fetchTodayScans = useCallback(async () => {
    setIsLoadingScans(true);
    setScansError(null);

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const { data, error } = await supabase
      .from('incoming_scans')
      .select('id, sku, status, quantity, location, size, color, created_at')
      .gte('created_at', todayStart.toISOString())
      .order('created_at', { ascending: false });

    if (error) {
      setScansError(error.message);
    } else {
      setScans((data as IncomingScan[]) ?? []);
    }
    setIsLoadingScans(false);
  }, []);

  useEffect(() => {
    fetchTodayScans();
  }, [fetchTodayScans]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedSku = sku.trim();
    if (!trimmedSku) {
      setMessage({ type: 'error', text: 'Please enter a SKU.' });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    const { error } = await supabase.from('incoming_scans').insert([
      {
        sku: trimmedSku,
        status: 'pending',
        quantity: 1,
        size: size.trim() || null,
        color: color.trim() || null,
      },
    ]);

    if (error) {
      setMessage({ type: 'error', text: error.message });
    } else {
      setMessage({
        type: 'success',
        text: `"${trimmedSku}"${size ? ` · ${size}` : ''}${color ? ` · ${color}` : ''} recorded as pending.`,
      });
      setSku(''); // Only SKU clears — size & color stay sticky
      fetchTodayScans();
    }

    setIsSubmitting(false);
  }

  function formatTime(iso: string) {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  const statusStyles: Record<IncomingScan['status'], string> = {
    pending: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    confirmed: 'bg-green-50 text-green-800 border-green-200',
    rejected: 'bg-red-50 text-red-800 border-red-200',
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header>
        <h2 className="text-2xl font-semibold text-slate-900">Warehouse Receiving</h2>
        <p className="mt-1 text-sm text-slate-500">
          Scan or enter a SKU to log an incoming item. Size and Color persist between scans.
        </p>
      </header>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* SKU — clears after submit */}
        <div>
          <label htmlFor="sku" className="block text-sm font-medium text-slate-700">
            SKU
          </label>
          <input
            id="sku"
            type="text"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            placeholder="e.g. NK-AIR-001"
            autoFocus
            autoComplete="off"
            disabled={isSubmitting}
            className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
          />
        </div>

        {/* Size + Color — sticky */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="size" className="block text-sm font-medium text-slate-700">
              Size
              <span className="ml-1 text-xs font-normal text-slate-400">(sticky)</span>
            </label>
            <input
              id="size"
              type="text"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              placeholder="e.g. 42"
              autoComplete="off"
              disabled={isSubmitting}
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
            />
          </div>

          <div>
            <label htmlFor="color" className="block text-sm font-medium text-slate-700">
              Color
              <span className="ml-1 text-xs font-normal text-slate-400">(sticky)</span>
            </label>
            <input
              id="color"
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="e.g. Black"
              autoComplete="off"
              disabled={isSubmitting}
              className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100 disabled:text-slate-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95 disabled:bg-slate-400"
        >
          {isSubmitting ? 'Saving…' : 'Submit SKU'}
        </button>
      </form>

      {/* Feedback */}
      {message && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
            message.type === 'success'
              ? 'border-green-200 bg-green-50 text-green-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {message.type === 'success' ? '✓ ' : '✗ '}
          {message.text}
        </div>
      )}

      {/* Today's Scans */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">
            Today's Scans
            {!isLoadingScans && scans.length > 0 && (
              <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {scans.length}
              </span>
            )}
          </h3>
          <button
            onClick={fetchTodayScans}
            disabled={isLoadingScans}
            className="text-xs font-medium text-slate-500 hover:text-slate-900 disabled:opacity-40"
          >
            {isLoadingScans ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>

        {scansError && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            ✗ {scansError}
          </div>
        )}

        {isLoadingScans ? (
          <div className="space-y-2">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-14 animate-pulse rounded-2xl bg-slate-100" />
            ))}
          </div>
        ) : scans.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
            No scans recorded today yet.
          </div>
        ) : (
          <ul className="space-y-2">
            {scans.map((scan) => (
              <li
                key={scan.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-sm font-semibold text-slate-900">
                    {scan.sku}
                  </p>
                  <p className="mt-0.5 flex gap-2 text-xs text-slate-400">
                    <span>{formatTime(scan.created_at)}</span>
                    {scan.size && <span>· Size {scan.size}</span>}
                    {scan.color && <span>· {scan.color}</span>}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${statusStyles[scan.status]}`}
                >
                  {scan.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
