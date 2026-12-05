import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { FaHouse } from "react-icons/fa6";
import InputArea from "../../../components/common/forms/InputArea";
import InputField from "../../../components/common/forms/InputField";
import RadioField from "../../../components/common/forms/RadioField";
import { v2CheckoutSchema } from "../../../v2/validation/v2Schemas";
import {
  DELIVERY_WINDOW_CARDS,
  PAYMENT_METHODS,
} from "./eshopCatalogData";
import {
  EShopFormSection,
  EShopSlotSelector,
  FieldError,
} from "./EShopModalShell";
import useEShopBarterStore from "./useEShopBarterStore";

export default function CartPage() {
  const navigate = useNavigate();
  const {
    state,
    currentUser,
    toastMessage,
    updateCartQty,
    removeFromCart,
    placeOrder,
  } = useEShopBarterStore();

  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );

  const checkoutForm = useForm({
    resolver: yupResolver(v2CheckoutSchema),
    defaultValues: {
      fullName: currentUser?.name || "",
      phone: currentUser?.phone || "",
      alternatePhone: "",
      email: currentUser?.email || "",
      city: currentUser?.city || "Pune",
      state: "Maharashtra",
      landmark: "",
      pinCode: currentUser?.pinCode || "411038",
      address: "",
      deliveryWindow: DELIVERY_WINDOW_CARDS[0].value,
      paymentMethod: PAYMENT_METHODS[0].id,
      orderNotes: "",
    },
  });

  const watchedDeliveryWindow = useWatch({
    control: checkoutForm.control,
    name: "deliveryWindow",
  });

  const handleSubmitCheckout = (values) => {
    const order = placeOrder({
      customerName: values.fullName,
      customerPhone: values.phone,
      email: values.email,
      address: `${values.address}, Near ${values.landmark}, ${values.city}, ${values.state} - ${values.pinCode}`,
      deliveryWindow: values.deliveryWindow,
      paymentMethod: values.paymentMethod,
      orderNotes: values.orderNotes,
    });
    if (order) {
      setConfirmedOrder(order);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main
      aria-label="Shopping Cart and Checkout — JYA Marketplace"
      className="min-h-[calc(100vh-4.5rem)] bg-[#FAF6EE] text-[#1D3124] font-sans antialiased selection:bg-[#7B1B28] selection:text-white"
    >
      <div className="mx-auto max-w-[1320px] xl:max-w-[1360px] px-3 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-[#5A5349]"
            >
              <Link
                to="/v4/e-shop"
                className="inline-flex items-center gap-1 text-[#2F7241] hover:text-[#1D4E2F]"
              >
                <FaHouse aria-hidden="true" className="h-3.5 w-3.5" />
                <span>E-Shop</span>
              </Link>
              <ChevronRight aria-hidden="true" className="h-3 w-3 text-[#7D7568]" />
              <span className="font-semibold text-[#1D2D21]">
                Cart &amp; Checkout
              </span>
            </nav>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#14351F] flex items-center gap-2.5">
              <span>
                {confirmedOrder
                  ? `Order Confirmed (${confirmedOrder.id})`
                  : "Shopping Cart & Checkout"}
              </span>
              {!confirmedOrder && (
                <span className="rounded-full bg-[#DCEBD2] px-3 py-0.5 font-sans text-xs font-extrabold text-[#1E562E]">
                  {cartCount} {cartCount === 1 ? "Item" : "Items"}
                </span>
              )}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/v4/wishlist"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5DBC8] bg-white px-4 py-2 text-xs font-bold text-[#1D2D21] hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors"
            >
              <Heart aria-hidden="true" className="h-3.5 w-3.5 text-[#7B1B28]" />
              <span>Wishlist ({state.wishlistIds.length})</span>
            </Link>

            <Link
              to="/v4/e-shop"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E5DBC8] bg-white px-4 py-2 text-xs font-bold text-[#1D2D21] hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>

        {confirmedOrder ? (
          <section className="rounded-2xl border border-[#C9A45C]/60 bg-white p-6 sm:p-8 shadow-[0_6px_22px_rgba(32,26,15,0.05)] space-y-5">
            <div className="rounded-2xl border border-[#DCE6CB] bg-[#EFF4E4] p-5 flex items-start gap-3.5">
              <CheckCircle2
                aria-hidden="true"
                className="h-7 w-7 text-[#1D4E2F] shrink-0 mt-0.5"
              />
              <div className="space-y-1 text-xs sm:text-sm text-[#1D2D21]">
                <p className="font-serif text-lg sm:text-xl font-bold text-[#14351F]">
                  Thank you, {confirmedOrder.customerName}! Your order is
                  confirmed.
                </p>
                <p>
                  Order Reference:{" "}
                  <strong className="text-[#7B1B28]">
                    {confirmedOrder.id}
                  </strong>{" "}
                  · Total Paid:{" "}
                  <strong>
                    ₹{Number(confirmedOrder.total).toLocaleString("en-IN")}
                  </strong>
                </p>
                <p>
                  Delivery Window:{" "}
                  <strong>{confirmedOrder.deliveryWindow}</strong> · Payment:{" "}
                  <strong>{confirmedOrder.paymentMethod}</strong>
                </p>
                <p>Dispatch Address: {confirmedOrder.address}</p>
              </div>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-serif text-base font-bold text-[#14351F]">
                Ordered Items ({confirmedOrder.items.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {confirmedOrder.items.map((ordered) => (
                  <div
                    key={ordered.id}
                    className="flex items-center gap-3 rounded-xl border border-[#EDE5D5] bg-[#FAF6EE] p-3"
                  >
                    <img
                      src={ordered.image}
                      alt={ordered.title}
                      className="h-12 w-12 rounded-lg object-cover border border-[#E5DBC8] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1D2D21] truncate">
                        {ordered.title}
                      </p>
                      <p className="text-[11px] text-[#5A5349]">
                        Qty: {ordered.qty} × ₹
                        {Number(ordered.price).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  navigate("/v4/e-shop");
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-6 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Explore More Ayurvedic Products</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
          </section>
        ) : state.cart.length === 0 ? (
          <section className="rounded-2xl border border-[#E5DBC8] bg-white p-10 sm:p-14 text-center space-y-4 shadow-[0_6px_22px_rgba(32,26,15,0.04)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF6EE] border border-[#E5DBC8] text-[#7B1B28]">
              <ShoppingBag aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#14351F]">
              Your Shopping Cart Is Empty
            </h2>
            <p className="mx-auto max-w-md text-xs sm:text-sm text-[#5A5349]">
              Click Buy Now on any product card to view its full Ayurvedic
              details and add items to your Cart for address and payment
              checkout.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate("/v4/e-shop")}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Browse JYA Marketplace</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
              {state.wishlistIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigate("/v4/wishlist")}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#8B2331] bg-white px-5 py-2.5 text-xs font-bold text-[#7B1B28] hover:bg-[#FAF2F3] transition-colors cursor-pointer"
                >
                  <Heart aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Open Wishlist ({state.wishlistIds.length})</span>
                </button>
              )}
            </div>
          </section>
        ) : (
          <form
            onSubmit={checkoutForm.handleSubmit(handleSubmitCheckout)}
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_370px] xl:grid-cols-[minmax(0,1fr)_400px] gap-6 items-start"
          >
            <div className="space-y-5 min-w-0">
              <section className="rounded-2xl border border-[#E5DBC8] bg-white p-4 sm:p-5 shadow-[0_4px_16px_rgba(32,26,15,0.04)] space-y-3">
                <div className="flex items-center justify-between gap-2 border-b border-[#EDE5D5] pb-3">
                  <h2 className="font-serif text-lg font-bold text-[#14351F]">
                    1. Review Cart Items ({cartCount})
                  </h2>
                  <Link
                    to="/v4/e-shop"
                    className="text-xs font-bold text-[#7B1B28] hover:underline"
                  >
                    + Add More Products
                  </Link>
                </div>

                <div className="space-y-3">
                  {state.cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EDE5D5] bg-[#FAF6EE] p-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Link
                          to={`/v4/e-shop/${item.id}`}
                          className="h-16 w-16 rounded-xl overflow-hidden border border-[#E5DBC8] bg-white shrink-0"
                        >
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                            {item.category || "Ayurvedic Product"}
                          </p>
                          <Link
                            to={`/v4/e-shop/${item.id}`}
                            className="block font-serif text-sm sm:text-base font-bold text-[#14351F] truncate hover:text-[#7B1B28]"
                          >
                            {item.title}
                          </Link>
                          <p className="text-xs font-semibold text-[#5A5349]">
                            ₹{Number(item.price).toLocaleString("en-IN")} ×{" "}
                            {item.qty} ={" "}
                            <strong className="text-[#7B1B28]">
                              ₹
                              {(
                                Number(item.price) * Number(item.qty)
                              ).toLocaleString("en-IN")}
                            </strong>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-lg border border-[#DCD1BC] bg-white divide-x divide-[#EAE1D0]">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center text-[#1D2D21] hover:bg-[#FAF6EE] cursor-pointer"
                          >
                            <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[34px] text-center text-xs font-bold text-[#1D2D21]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center text-[#1D2D21] hover:bg-[#FAF6EE] cursor-pointer"
                          >
                            <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.title} from Cart`}
                          className="rounded-lg border border-[#EDE5D5] bg-white p-2 text-[#7A5628] hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 aria-hidden="true" className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <EShopFormSection
                step="02"
                title="Recipient Contact & Shipping Address Details"
                hint="Delivery Destination"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <InputField
                      name="fullName"
                      label="Recipient Full Name *"
                      control={checkoutForm.control}
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.fullName}
                    />
                    <FieldError
                      error={checkoutForm.formState.errors.fullName}
                    />
                  </div>
                  <div>
                    <InputField
                      name="phone"
                      label="Primary Mobile *"
                      control={checkoutForm.control}
                      dontCapitalize
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.phone}
                    />
                    <FieldError error={checkoutForm.formState.errors.phone} />
                  </div>
                  <div>
                    <InputField
                      name="email"
                      label="Email Address *"
                      control={checkoutForm.control}
                      dontCapitalize
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.email}
                    />
                    <FieldError error={checkoutForm.formState.errors.email} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <InputField
                      name="city"
                      label="City / Village *"
                      control={checkoutForm.control}
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.city}
                    />
                    <FieldError error={checkoutForm.formState.errors.city} />
                  </div>
                  <div>
                    <InputField
                      name="state"
                      label="State *"
                      control={checkoutForm.control}
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.state}
                    />
                    <FieldError error={checkoutForm.formState.errors.state} />
                  </div>
                  <div>
                    <InputField
                      name="pinCode"
                      label="6-Digit PIN Code *"
                      control={checkoutForm.control}
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.pinCode}
                    />
                    <FieldError error={checkoutForm.formState.errors.pinCode} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <InputField
                      name="address"
                      label="Full Street, House No. & Locality *"
                      control={checkoutForm.control}
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.address}
                    />
                    <FieldError error={checkoutForm.formState.errors.address} />
                  </div>
                  <div>
                    <InputField
                      name="landmark"
                      label="Nearby Landmark *"
                      control={checkoutForm.control}
                      shrink
                      InputLabelProps={{ shrink: true }}
                      error={checkoutForm.formState.errors.landmark}
                    />
                    <FieldError
                      error={checkoutForm.formState.errors.landmark}
                    />
                  </div>
                </div>
              </EShopFormSection>

              <EShopFormSection
                step="03"
                title="Delivery Slot & Payment Method"
                hint="Secure Checkout"
              >
                <EShopSlotSelector
                  label="Preferred Delivery Window *"
                  value={watchedDeliveryWindow}
                  onChange={(val) =>
                    checkoutForm.setValue("deliveryWindow", val, {
                      shouldValidate: true,
                    })
                  }
                  slots={DELIVERY_WINDOW_CARDS}
                  error={checkoutForm.formState.errors.deliveryWindow}
                />

                <div className="rounded-xl border border-[#EDE5D5] bg-white p-3.5 sm:p-4 space-y-1">
                  <p className="text-xs font-bold text-[#0F3D26]">
                    Payment Method *
                  </p>
                  <RadioField
                    name="paymentMethod"
                    control={checkoutForm.control}
                    dataArray={PAYMENT_METHODS}
                    error={checkoutForm.formState.errors.paymentMethod}
                  />
                </div>

                <InputArea
                  name="orderNotes"
                  label="Order / Delivery Notes (Optional)"
                  placeholder="Any specific gate instructions or dispensary pickup notes..."
                  control={checkoutForm.control}
                  minRows={2}
                />
              </EShopFormSection>
            </div>

            <aside className="rounded-2xl border border-[#E5DBC8] bg-white p-5 shadow-[0_6px_22px_rgba(32,26,15,0.05)] space-y-4 lg:sticky lg:top-24">
              <h2 className="font-serif text-lg font-bold text-[#14351F] border-b border-[#EDE5D5] pb-3">
                Order Summary
              </h2>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-[#4A554A]">
                  <span>Items Subtotal ({cartCount})</span>
                  <span className="font-bold text-[#1D2D21]">
                    ₹{cartSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#4A554A]">
                  <span>Delivery &amp; Packaging</span>
                  <span className="font-bold text-[#1E562E]">FREE</span>
                </div>
                <div className="border-t border-[#EDE5D5] pt-3 flex items-center justify-between text-sm">
                  <span className="font-bold text-[#14351F]">Total Payable</span>
                  <span className="font-serif text-xl font-extrabold text-[#7B1B28]">
                    ₹{cartSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE6CB] bg-[#EFF4E4] p-3 flex items-start gap-2.5 text-[11px] text-[#1E472D]">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-4 w-4 text-[#2E6A3C] shrink-0 mt-0.5"
                />
                <span>
                  100% Authentic Ayurvedic provisions · Easy 7-day community
                  returns.
                </span>
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-6 py-3 text-sm font-bold text-white shadow-[0_6px_16px_rgba(110,18,30,0.3)] hover:brightness-110 transition-all cursor-pointer"
              >
                <span>
                  Place Order &amp; Pay ₹{cartSubtotal.toLocaleString("en-IN")}
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </aside>
          </form>
        )}
      </div>

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-[70] rounded-full border border-[#D4B882] bg-[#1E3326] text-[#FAF5E8] px-5 py-3 shadow-2xl font-sans text-xs font-bold"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
