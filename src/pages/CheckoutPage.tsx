import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { useStore } from '../context/StoreContext';
import { checkoutService } from '../services';
import type {
  DemoCheckoutConfirmation,
  DemoCustomerDetails,
  DemoDeliveryAddress,
} from '../types';
import { formatINR } from '../utils/formatters';
import { useDocumentMeta } from '../utils/seo';

const STEPS = [
  '1. Shopping Bag',
  '2. Customer Details',
  '3. Delivery Address',
  '4. Order Summary',
  '5. Demo Confirmation',
] as const;

export function CheckoutPage() {
  useDocumentMeta(
    'Demo Checkout',
    'Frontend demonstration checkout experience for VAYRA — no real payments or orders are processed.'
  );

  const { cart, updateBagQuantity, removeFromBag, clearBag, pushToast } = useStore();
  const [step, setStep] = useState<number>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<DemoCheckoutConfirmation | null>(null);

  const [customer, setCustomer] = useState<DemoCustomerDetails>({
    fullName: '',
    email: '',
    phone: '',
    stylingNote: '',
  });

  const [address, setAddress] = useState<DemoDeliveryAddress>({
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    deliveryPreference: 'standard',
  });

  const estimatedShipping =
    address.deliveryPreference === 'express'
      ? 450
      : address.deliveryPreference === 'atelier_pickup'
        ? 0
        : cart.subtotal >= 15000
          ? 0
          : 250;

  const goNextFromCustomer = () => {
    const res = checkoutService.validateCustomerDetails(customer);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setStep(3);
  };

  const goNextFromAddress = () => {
    const res = checkoutService.validateDeliveryAddress(address);
    if (!res.valid) {
      setErrors(res.errors);
      return;
    }
    setErrors({});
    setStep(4);
  };

  const handleConfirmDemo = async () => {
    setSubmitting(true);
    try {
      const result = await checkoutService.createDemoCheckout({
        customer,
        address,
        items: cart.items,
      });
      setConfirmation(result);
      await clearBag();
      setStep(5);
    } catch (err) {
      pushToast({
        title: 'Check Demo Details',
        description: err instanceof Error ? err.message : 'Unable to complete demo checkout.',
        tone: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F7F3ED] min-h-screen py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Demo Warning Banner */}
        <div className="mb-8 bg-[#54202C] text-[#F7F3ED] border border-[#B18A55] p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-[#B18A55] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm">
            <span className="font-semibold uppercase tracking-[0.16em] text-[#B18A55] mr-2">
              Demonstration Checkout Only:
            </span>
            No real payment gateway is active, no card details are collected, and no real order will be placed.
          </div>
        </div>

        {/* Step Indicator */}
        <nav aria-label="Checkout Steps" className="mb-10 overflow-x-auto pb-2">
          <ol className="flex items-center gap-2 sm:gap-4 min-w-max">
            {STEPS.map((label, idx) => {
              const num = idx + 1;
              const active = step === num;
              const completed = step > num;
              return (
                <li
                  key={label}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] border ${
                    active
                      ? 'bg-[#54202C] text-[#F7F3ED] border-[#54202C] font-semibold'
                      : completed
                        ? 'bg-white text-[#54202C] border-[#B18A55]'
                        : 'bg-white/60 text-[#242122]/55 border-[#DCCDBB]'
                  }`}
                >
                  {label}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Step 5: Demo Confirmation */}
        {step === 5 && confirmation && (
          <div className="bg-white border border-[#B18A55] p-6 sm:p-10 max-w-3xl mx-auto shadow-sm space-y-6">
            <div className="flex items-start gap-4 pb-6 border-b border-[#DCCDBB]">
              <CheckCircle2 className="h-8 w-8 text-[#54202C] shrink-0" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold">
                  {confirmation.demoReferenceId}
                </p>
                <h1 className="font-editorial text-3xl sm:text-4xl text-[#242122] mt-1">
                  {confirmation.bannerMessage}
                </h1>
                <p className="text-sm text-[#242122]/75 mt-2">
                  Thank you for previewing the VAYRA shopping experience. In Stage 2 production, this step records a server-validated PostgreSQL order and Razorpay payment verification.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="bg-[#F7F3ED] p-4 border border-[#DCCDBB]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B18A55] font-semibold mb-1.5">
                  Demo Customer
                </p>
                <p className="font-medium text-[#242122]">{confirmation.customer.fullName}</p>
                <p className="text-xs text-[#242122]/75">{confirmation.customer.email}</p>
                <p className="text-xs text-[#242122]/75">{confirmation.customer.phone}</p>
              </div>
              <div className="bg-[#F7F3ED] p-4 border border-[#DCCDBB]">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B18A55] font-semibold mb-1.5">
                  Demo Delivery Address
                </p>
                <p className="text-xs text-[#242122]">{confirmation.address.addressLine1}</p>
                {confirmation.address.addressLine2 && (
                  <p className="text-xs text-[#242122]">{confirmation.address.addressLine2}</p>
                )}
                <p className="text-xs text-[#242122]">
                  {confirmation.address.city}, {confirmation.address.state} – {confirmation.address.postalCode}
                </p>
              </div>
            </div>

            <div className="border-t border-[#DCCDBB] pt-5 space-y-2 text-sm">
              {confirmation.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>
                    {item.name} ({item.size}, {item.colour}) × {item.quantity}
                  </span>
                  <span className="font-medium">{formatINR(item.unitPrice * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-[#DCCDBB] font-semibold text-base">
                <span>Demo Total</span>
                <span className="text-[#54202C]">{formatINR(confirmation.total)}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Button to="/shop">Continue Browsing Catalog</Button>
              <Button to="/" variant="outline">Return to Homepage</Button>
            </div>
          </div>
        )}

        {/* Steps 1–4 */}
        {step < 5 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 bg-white border border-[#DCCDBB] p-6 sm:p-8">
              {/* STEP 1: BAG */}
              {step === 1 && (
                <div>
                  <h1 className="font-editorial text-3xl text-[#242122] mb-6">
                    Your Shopping Bag ({cart.itemCount})
                  </h1>

                  {cart.items.length === 0 ? (
                    <div className="py-12 text-center space-y-4">
                      <ShoppingBag className="h-10 w-10 text-[#54202C] mx-auto" />
                      <p className="font-editorial text-2xl">Your bag is currently empty.</p>
                      <Button to="/shop">Explore Pieces</Button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {cart.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 pb-5 border-b border-[#DCCDBB]/70"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-28 w-21 object-cover object-top bg-[#F7F3ED]"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <Link
                                  to={`/product/${item.slug}`}
                                  className="font-editorial text-lg text-[#242122] hover:text-[#54202C]"
                                >
                                  {item.name}
                                </Link>
                                <p className="text-xs text-[#242122]/65 mt-0.5">
                                  Size: {item.size} · Colour: {item.colour} · SKU: {item.sku}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeFromBag(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="text-[#242122]/45 hover:text-[#54202C] p-1"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <div className="inline-flex items-center border border-[#DCCDBB]">
                                <button
                                  type="button"
                                  onClick={() => updateBagQuantity(item.id, item.quantity - 1)}
                                  aria-label="Decrease quantity"
                                  className="p-1.5 hover:bg-[#F7F3ED]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="px-3 text-xs font-medium">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => updateBagQuantity(item.id, item.quantity + 1)}
                                  aria-label="Increase quantity"
                                  className="p-1.5 hover:bg-[#F7F3ED]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <span className="text-sm font-semibold">
                                {formatINR(item.unitPrice * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div className="pt-4 flex justify-between items-center">
                        <Link
                          to="/shop"
                          className="text-xs uppercase tracking-[0.18em] text-[#54202C] hover:underline"
                        >
                          ← Continue Shopping
                        </Link>
                        <Button onClick={() => setStep(2)}>
                          Continue to Customer Details <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: CUSTOMER DETAILS */}
              {step === 2 && (
                <div className="space-y-5">
                  <h1 className="font-editorial text-3xl text-[#242122]">
                    Customer Details (Demo)
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="chk-name" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="chk-name"
                        type="text"
                        value={customer.fullName}
                        onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                        placeholder="e.g., Ananya Sharma (Demo)"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                      {errors.fullName && <p className="text-xs text-[#54202C] mt-1">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="chk-email" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="chk-email"
                        type="email"
                        value={customer.email}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        placeholder="demo@example.com"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                      {errors.email && <p className="text-xs text-[#54202C] mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="chk-phone" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        value={customer.phone}
                        onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                        placeholder="+91 98200 00000"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                      {errors.phone && <p className="text-xs text-[#54202C] mt-1">{errors.phone}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="chk-note" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        Tailoring or Gift Note (Optional)
                      </label>
                      <textarea
                        id="chk-note"
                        rows={3}
                        value={customer.stylingNote}
                        onChange={(e) => setCustomer({ ...customer, stylingNote: e.target.value })}
                        placeholder="Optional hemline or gift message note..."
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button onClick={goNextFromCustomer}>
                      Continue to Delivery <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3: DELIVERY ADDRESS */}
              {step === 3 && (
                <div className="space-y-5">
                  <h1 className="font-editorial text-3xl text-[#242122]">
                    Delivery Address (Demo)
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="chk-addr1" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        Address Line 1 *
                      </label>
                      <input
                        id="chk-addr1"
                        type="text"
                        value={address.addressLine1}
                        onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                        placeholder="Building, street, or residence"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                      {errors.addressLine1 && <p className="text-xs text-[#54202C] mt-1">{errors.addressLine1}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="chk-addr2" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        Address Line 2 (Optional)
                      </label>
                      <input
                        id="chk-addr2"
                        type="text"
                        value={address.addressLine2}
                        onChange={(e) => setAddress({ ...address, addressLine2: e.target.value })}
                        placeholder="Apartment, landmark, locality"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="chk-city" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        City *
                      </label>
                      <input
                        id="chk-city"
                        type="text"
                        value={address.city}
                        onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        placeholder="Mumbai"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                      {errors.city && <p className="text-xs text-[#54202C] mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <label htmlFor="chk-state" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        State *
                      </label>
                      <input
                        id="chk-state"
                        type="text"
                        value={address.state}
                        onChange={(e) => setAddress({ ...address, state: e.target.value })}
                        placeholder="Maharashtra"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                      {errors.state && <p className="text-xs text-[#54202C] mt-1">{errors.state}</p>}
                    </div>

                    <div>
                      <label htmlFor="chk-pin" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        PIN Code *
                      </label>
                      <input
                        id="chk-pin"
                        type="text"
                        maxLength={6}
                        value={address.postalCode}
                        onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                        placeholder="400001"
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                      />
                      {errors.postalCode && <p className="text-xs text-[#54202C] mt-1">{errors.postalCode}</p>}
                    </div>

                    <div>
                      <label htmlFor="chk-pref" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                        Delivery Option
                      </label>
                      <select
                        id="chk-pref"
                        value={address.deliveryPreference}
                        onChange={(e) =>
                          setAddress({
                            ...address,
                            deliveryPreference: e.target.value as DemoDeliveryAddress['deliveryPreference'],
                          })
                        }
                        className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm bg-white focus:border-[#54202C] focus:outline-none"
                      >
                        <option value="standard">Standard Courier (Free over ₹15,000)</option>
                        <option value="express">Express Air Dispatch (₹450)</option>
                        <option value="atelier_pickup">Kala Ghoda Atelier Pickup (Free)</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button onClick={goNextFromAddress}>
                      Review Order Summary <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4: ORDER SUMMARY */}
              {step === 4 && (
                <div className="space-y-6">
                  <h1 className="font-editorial text-3xl text-[#242122]">
                    Order Summary &amp; Demo Confirmation
                  </h1>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="bg-[#F7F3ED] p-4 border border-[#DCCDBB]">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#B18A55] font-semibold mb-1">
                        Customer
                      </p>
                      <p className="font-medium">{customer.fullName}</p>
                      <p className="text-xs text-[#242122]/75">{customer.email} · {customer.phone}</p>
                    </div>
                    <div className="bg-[#F7F3ED] p-4 border border-[#DCCDBB]">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#B18A55] font-semibold mb-1">
                        Delivery To
                      </p>
                      <p className="text-xs">{address.addressLine1}</p>
                      <p className="text-xs">
                        {address.city}, {address.state} – {address.postalCode}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F7F3ED] border border-[#B18A55]/50 p-4 text-xs text-[#54202C]">
                    No payment card information is collected in Stage 1. Clicking below simulates checkout confirmation only.
                  </div>

                  <div className="pt-2 flex justify-between">
                    <Button variant="outline" onClick={() => setStep(3)}>
                      <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                    <Button onClick={handleConfirmDemo} disabled={submitting} size="lg">
                      {submitting ? 'Generating Demo Summary...' : 'Complete Demo Checkout'}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="bg-white border border-[#DCCDBB] p-6 sticky top-24 space-y-4">
                <h2 className="font-editorial text-2xl text-[#242122] pb-3 border-b border-[#DCCDBB]">
                  Bag Summary
                </h2>
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {cart.items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2 text-xs">
                      <span className="text-[#242122]/85">
                        {item.name} ({item.size}) × {item.quantity}
                      </span>
                      <span className="font-medium shrink-0">
                        {formatINR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#DCCDBB] pt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#242122]/70">Subtotal</span>
                    <span>{formatINR(cart.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#242122]/70">Estimated Shipping (Demo)</span>
                    <span>{estimatedShipping === 0 ? 'Complimentary' : formatINR(estimatedShipping)}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#DCCDBB] font-semibold text-base">
                    <span>Demo Total</span>
                    <span className="text-[#54202C]">
                      {formatINR(cart.subtotal + estimatedShipping)}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
