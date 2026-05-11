<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Invoice #{{ 'INV' . str_pad($invoice->id, 6, '0', STR_PAD_LEFT) }}</title>

  <style>
    body { font-family: DejaVu Sans, sans-serif; font-size: 12px; line-height: 1.5; }
    h2, h4 { margin: 4px 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; }
    th, td { border: 1px solid #333; padding: 6px; text-align: left; }
    th { background: #f0f0f0; }
    .right { text-align: right; }
    .summary-table { width: 40%; float: right; margin-top: 12px; }
    .clearfix { clear: both; }
  </style>
</head>
<body>
  <h2>Invoice: #{{ 'INV' . str_pad($invoice->id, 6, '0', STR_PAD_LEFT) }}</h2>
  <div>Date: {{ $invoice->invoice_date->format('F j, Y') }}</div>

  <h4>Customer Information</h4>
  <div><strong>Name:</strong> {{ $invoice->order->customer->name ?? 'N/A' }}</div>
  <div><strong>Email:</strong> {{ $invoice->order->customer->email ?? 'N/A' }}</div>
  @if($invoice->customer->phone ?? $invoice->order->bkash_number ?? $invoice->order->nagad_number)
    <div><strong>Phone:</strong> {{ $invoice->customer->phone ?? $invoice->order->bkash_number ?? $invoice->order->nagad_number }}</div>
  @endif
  @if($invoice->customer->address ?? $invoice->order->address)
    <div><strong>Address:</strong> {{ $invoice->customer->address ?? $invoice->order->address }}</div>
  @endif

  <h4>Products Ordered</h4>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Product</th>
        <th class="right">Price</th>
        <th class="right">Qty</th>
        <th class="right">Subtotal</th>
      </tr>
    </thead>
    <tbody>
      @foreach($invoice->items as $i => $item)
        <tr>
          <td>{{ $i + 1 }}</td>
          <td>{{ $item->product->title ?? 'Product #' . $item->product_id }}</td>
          <td class="right">{{ number_format($item->price, 2) }} Tk</td>
          <td class="right">{{ $item->quantity }}</td>
          <td class="right">{{ number_format($item->subtotal, 2) }} Tk</td>
        </tr>
      @endforeach
      @if($invoice->items->isEmpty())
        <tr><td colspan="5" class="text-center">No items</td></tr>
      @endif
    </tbody>
  </table>

  <table class="summary-table">
    <tr>
      <td class="right">Subtotal</td>
      <td class="right">{{ number_format($invoice->items->sum('subtotal'), 2) }} Tk</td>
    </tr>
    
    <tr>
      <td class="right"><strong>Total</strong></td>
      <td class="right"><strong>{{ number_format($invoice->total_amount ?? ($invoice->items->sum('subtotal')), 2) }} Tk</strong></td>
    </tr>
    <tr>
      <td class="right">Payment Method</td>
      <td class="right">{{ $invoice->order->payment_method === 'cod' ? 'Cash On Delivery' : ($invoice->order->payment_method ?? 'N/A') }}
</td>
    </tr>
    @if($invoice->order->bkash_trx || $invoice->order->nagad_trx)
      <tr>
        <td class="right">Transaction ID</td>
        <td class="right">{{ $invoice->order->bkash_trx ?? $invoice->order->nagad_trx }}</td>
      </tr>
    @endif
  </table>

  <div class="clearfix"></div>

  @if($invoice->note)
    <div style="margin-top: 20px;">
      <strong>Order Note:</strong>
      <p>{{ $invoice->note }}</p>
    </div>
  @endif

  <div style="margin-top: 40px;">Thank you for your order.</div>
</body>
</html>
