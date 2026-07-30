import React, { useState } from 'react';
import { useCMS } from '../../hooks/useCMS';
import { 
  ShoppingCart, 
  FileText, 
  Truck, 
  CheckCircle, 
  Printer, 
  Clock, 
  User, 
  Mail, 
  MapPin,
  X
} from 'lucide-react';
import { Order, OrderStatus } from '../../types';

export const OrderManager: React.FC = () => {
  const { orders, store } = useCMS();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isViewingInvoice, setIsViewingInvoice] = useState(false);

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    store.updateOrderStatus(orderId, status);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-indigo-600" />
            <span>Orders & Invoice Management</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Track customer purchases, update fulfillment statuses, and generate PDF printable invoices.
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
              <th className="p-4">Order Number</th>
              <th className="p-4">Customer Details</th>
              <th className="p-4">Items Count</th>
              <th className="p-4">Total Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">{order.orderNumber}</td>
                <td className="p-4">
                  <div className="font-bold text-slate-800 dark:text-slate-200">{order.customerName}</div>
                  <div className="text-[11px] text-slate-500">{order.customerEmail}</div>
                </td>
                <td className="p-4 text-slate-600 dark:text-slate-400 font-semibold">{order.items.length} Item(s)</td>
                <td className="p-4 font-extrabold text-slate-900 dark:text-white">${order.totalAmount.toFixed(2)}</td>
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
                    className="bg-slate-100 dark:bg-slate-800 text-xs font-semibold rounded-lg p-1.5 border border-slate-300 dark:border-slate-700 outline-none cursor-pointer"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="PROCESSING">Processing</option>
                    <option value="SHIPPED">Shipped</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </td>
                <td className="p-4 text-right space-x-2">
                  <button
                    onClick={() => {
                      setSelectedOrder(order);
                      setIsViewingInvoice(true);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold text-xs inline-flex items-center gap-1 hover:bg-indigo-100 transition"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Invoice</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invoice Modal */}
      {isViewingInvoice && selectedOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Invoice - {selectedOrder.orderNumber}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold flex items-center gap-1 hover:bg-slate-200"
                >
                  <Printer className="w-4 h-4" /> Print PDF
                </button>
                <button onClick={() => setIsViewingInvoice(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Invoice Header Details */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="font-bold text-indigo-600 uppercase tracking-wider mb-1">Billed To:</div>
                <div className="font-bold text-slate-800 dark:text-slate-200">{selectedOrder.customerName}</div>
                <div className="text-slate-500">{selectedOrder.customerEmail}</div>
                <div className="text-slate-500 mt-1">{selectedOrder.shippingAddress}</div>
              </div>

              <div className="text-right">
                <div className="font-bold text-indigo-600 uppercase tracking-wider mb-1">Invoice Details:</div>
                <div className="text-slate-500">Date: {new Date(selectedOrder.createdAt).toLocaleDateString()}</div>
                <div className="text-slate-500">Tracking: {selectedOrder.trackingNumber || 'TRK-982104'}</div>
                <div className="text-slate-500">Payment: Visa ending in 4242</div>
              </div>
            </div>

            {/* Items Table */}
            <table className="w-full text-left text-xs border-collapse border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-300">
                  <th className="p-3">Item Description</th>
                  <th className="p-3">SKU</th>
                  <th className="p-3">Qty</th>
                  <th className="p-3 text-right">Unit Price</th>
                  <th className="p-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {selectedOrder.items.map((item) => (
                  <tr key={item.id}>
                    <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{item.productName}</td>
                    <td className="p-3 text-slate-400 font-mono">{item.sku}</td>
                    <td className="p-3 font-bold">{item.quantity}</td>
                    <td className="p-3 text-right">${item.price.toFixed(2)}</td>
                    <td className="p-3 text-right font-bold">${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total Calculation */}
            <div className="flex justify-end pt-2 text-xs space-y-1">
              <div className="w-64 space-y-1">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span>${selectedOrder.totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Shipping:</span>
                  <span>${selectedOrder.shippingAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-sm text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
                  <span>Grand Total:</span>
                  <span>${(selectedOrder.totalAmount + selectedOrder.shippingAmount).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
