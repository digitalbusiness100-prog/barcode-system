import { ReceivingForm } from './ReceivingForm';
import { useReceivingData } from '../hooks/useReceivingData';

export function ReceivingDashboard() {
  const { orders, createOrder } = useReceivingData();

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-2xl font-semibold text-slate-900">Warehouse Receiving</h2>
        <p className="mt-2 text-slate-600">Track incoming shipments and prepare received inventory.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">Recent Receiving Orders</h3>
          <div className="mt-6 space-y-4">
            {orders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-500">
                No receiving orders yet. Use the form to add a shipment.
              </div>
            ) : (
              orders.map((order) => (
                <article key={order.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-500">Order ID</p>
                      <p className="text-lg font-semibold text-slate-900">{order.id}</p>
                    </div>
                    <p className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{order.status}</p>
                  </div>
                  <div className="mt-4 text-sm text-slate-600">
                    <p>Supplier: {order.supplier}</p>
                    <p>Received items: {order.items.length}</p>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        <ReceivingForm onSubmit={createOrder} />
      </div>
    </section>
  );
}
