'use client'

import { formatCurrency, formatDate } from '@/lib/utils'
import { Printer, X, Download, ReceiptText, Store, Calendar, Hash, CreditCard, Wallet } from 'lucide-react'

interface ReceiptItem {
  product_name: string
  product_sku: string
  quantity: number
  unit_price: number
  subtotal: number
}

interface Receipt {
  id: number
  receipt_number: string
  items: ReceiptItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  amount_paid: number
  change_amount: number
  payment_method: string
  created_at: string
}

interface PrintReceiptProps {
  receipt: Receipt
  onClose: () => void
}

export function PrintReceipt({ receipt, onClose }: PrintReceiptProps) {
  const handlePrint = () => {
    // Add print class to body
    document.body.classList.add('printing-receipt')

    // Trigger print
    window.print()

    // Remove print class after printing
    setTimeout(() => {
      document.body.classList.remove('printing-receipt')
    }, 100)
  }

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'cash':
        return <Wallet className="h-4 w-4" />
      case 'card':
      case 'credit_card':
      case 'debit_card':
        return <CreditCard className="h-4 w-4" />
      default:
        return <ReceiptText className="h-4 w-4" />
    }
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-sm flex items-center justify-center z-50 print:bg-white print:block print:static print:inset-auto">
      <div className="print-receipt-content bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto border border-gray-100/20 print:shadow-none print:max-w-full print:max-h-full print:overflow-visible print:rounded-none print:border-0">
        
        {/* Print-only header */}
        <div className="hidden print:block text-center mb-8 border-b-2 border-dashed border-gray-300 pb-6">
          <div className="flex justify-center mb-3">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-full">
              <Store className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">ModernStore</h1>
          <p className="text-sm text-gray-600 mt-1">Your trusted shopping partner</p>
          <p className="text-xs text-gray-500 mt-3 max-w-md mx-auto">
            123 Main Street, City, State 12345 | Phone: (555) 123-4567
          </p>
          <p className="text-xs text-gray-500 mt-1">support@modernstore.com | www.modernstore.com</p>
        </div>

        {/* Screen-only header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 print:hidden">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <ReceiptText className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold">Receipt</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-xl transition-all duration-200 hover:scale-110 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Receipt content */}
        <div className="p-6 print:p-8">
          {/* Store info for screen */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100 print:hidden">
            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 p-3 rounded-xl">
              <Store className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">ModernStore</h3>
              <p className="text-xs text-gray-500">Your trusted shopping partner</p>
            </div>
          </div>

          {/* Receipt info with icons */}
          <div className="mb-8 p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <Hash className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Receipt #</p>
                  <p className="font-semibold text-gray-900">{receipt.receipt_number}</p>
                </div>
              </div>
              <div className="flex items-start gap-2 justify-end text-right">
                <div className="bg-purple-100 p-2 rounded-lg order-1">
                  <Calendar className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Date & Time</p>
                  <p className="font-semibold text-gray-900">{formatDate(receipt.created_at)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Items table */}
          <div className="mb-8">
            <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <div className="w-1 h-4 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-full"></div>
              Order Items
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Item</th>
                    <th className="text-center py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Qty</th>
                    <th className="text-right py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Price</th>
                    <th className="text-right py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {receipt.items.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4">
                        <p className="font-medium text-gray-900">{item.product_name}</p>
                        <p className="text-xs text-gray-400">SKU: {item.product_sku}</p>
                      </td>
                      <td className="text-center py-4">
                        <span className="bg-gray-100 px-2 py-1 rounded-lg text-sm">
                          {item.quantity}
                        </span>
                      </td>
                      <td className="text-right py-4 text-gray-600">{formatCurrency(item.unit_price)}</td>
                      <td className="text-right py-4 font-medium text-gray-900">
                        {formatCurrency(item.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals */}
          <div className="mb-8 bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-100">
            <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <div className="w-1 h-4 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full"></div>
              Payment Summary
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-2">
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  Subtotal
                </span>
                <span className="font-medium text-gray-900">{formatCurrency(receipt.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-2">
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  Tax (18%)
                </span>
                <span className="font-medium text-gray-900">{formatCurrency(receipt.tax)}</span>
              </div>
              {receipt.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-600 flex items-center gap-2">
                    <span className="w-1 h-1 bg-green-500 rounded-full"></span>
                    Discount
                  </span>
                  <span className="font-medium text-green-600">-{formatCurrency(receipt.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold pt-3 border-t-2 border-dashed border-gray-200">
                <span className="text-gray-900">Total</span>
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {formatCurrency(receipt.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment info */}
          <div className="mb-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-100">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg">
                  {getPaymentIcon(receipt.payment_method)}
                </div>
                <div>
                  <p className="text-xs text-indigo-600">Payment Method</p>
                  <p className="font-semibold text-gray-900 capitalize">
                    {receipt.payment_method.replace('_', ' ')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-indigo-600">Amount Paid</p>
                <p className="font-semibold text-gray-900">{formatCurrency(receipt.amount_paid)}</p>
              </div>
              {receipt.change_amount > 0 && (
                <div className="col-span-2 flex justify-end pt-2 border-t border-indigo-200">
                  <div>
                    <p className="text-xs text-indigo-600">Change</p>
                    <p className="font-semibold text-green-600">{formatCurrency(receipt.change_amount)}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-6 border-t border-gray-100">
            <div className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-100 to-purple-100 px-6 py-3 rounded-full mb-3">
              <ReceiptText className="h-4 w-4 text-indigo-600" />
              <p className="font-semibold text-indigo-700">Thank you for your purchase!</p>
            </div>
            <p className="text-xs text-gray-400">
              For any queries, please contact us at support@modernstore.com
            </p>
            <p className="text-xs text-gray-300 mt-1">
              © 2024 ModernStore. All rights reserved.
            </p>
          </div>
        </div>

        {/* Action buttons (screen only) */}
        <div className="sticky bottom-0 bg-white p-6 border-t border-gray-100 flex gap-3 print:hidden">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-medium flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-500/30"
          >
            <Printer className="h-5 w-5" />
            Print Receipt
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-xl hover:bg-gray-200 transition-all duration-200 font-medium flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
          >
            <X className="h-5 w-5" />
            Close
          </button>
        </div>
      </div>
    </div>
  )
}