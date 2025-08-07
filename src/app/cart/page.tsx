'use client';

import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import {
  Button,
  Card,
  Input,
  Group,
  Text,
  Title,
  Divider,
} from '@mantine/core';
import { Controller, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { GetRequest } from '../../plugins/https';
import { APICreatePaymentIntent } from '../../api/cart';
import showNotify from "../../utils/notify";
import { APIUpdateOrderStatus } from '../../api/event';
import { Span } from 'next/dist/trace';
import { getCookie } from 'cookies-next';


const CheckoutForm = () => {
  const [cart, setCart] = useState([]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [cardError, setCardError] = useState<any>(null);
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const cartTracker = getCookie("tracker")

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    }
  });

  const grandTotal = cart?.reduce((acc, val:any) => {
    const adultPrice = parseFloat(val?.ticket?.ticketPrice) || 0;
    const childPrice = parseFloat(val?.ticket?.ticketPriceChild) || 0;
    const qty = val?.qty || 0;
    const childQty = val?.child_qty || 0;
    return acc + adultPrice * qty + childPrice * childQty;
  }, 0);

  const getCart = async () => {
    try {
      const res = await GetRequest(`/carts/all/${cartTracker}`);
      setCart(res?.data?.data || []);
      console.log(res?.data?.data)
    } catch (error) {
      setCardError('Failed to load cart');
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  const placeOrder = async (formData:any) => {
    try {
      // Implement your order creation API call here
      const orderData = {
        userDetail: `${formData.firstName} ${formData.lastName}`,
        grandTotal: grandTotal,
        deliveryAddress: 'N/A', // Modify based on your requirements
      };
      // Replace with your actual API call
      return { id: 'mock-order-id' }; // Mock response
    } catch (error) {
      throw new Error('Failed to place order');
    }
  };

  const updatePaymentStatus = async (orderResponse:any) => {
    try {
      // Implement your payment status update API call here
      // Replace with your actual API call
    } catch (error) {
      throw new Error('Failed to update payment status');
    }
  };

  const addPayment = async (paymentData:any) => {
    try {
      // Implement your payment recording API call here
      // Replace with your actual API call
    } catch (error) {
      throw new Error('Failed to record payment');
    }
  };

  const onSubmit = async (formData:any) => {
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setCardError(null);

    try {
      const cardElement = elements.getElement(CardElement);
      
      if (!cardElement) {
        setCardError('Card information is incomplete');
        setIsProcessing(false);
        return;
      }
      const payload = {
        amount:grandTotal,
        email: formData?.email,
        
        description:`${formData?.firstName} ${formData?.lastName}`
      }
      const response = await APICreatePaymentIntent(payload, cartTracker);


      const { client_secret, orderId } = response?.data;

      const result:any = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
          },
        },
        return_url: `${process.env.NEXT_PUBLIC_FRONT_BASE_URL}/success/payment`,
        receipt_email: formData.email,
      });

      if (result.error) {
        setCardError(result.error.message);
        await APIUpdateOrderStatus(orderId,{payment_status:"FAILED"})
        showNotify("error", result.error.message)
      } else {
        await APIUpdateOrderStatus(orderId,{payment_status:"COMPLETED"})
        showNotify("success","Payment accepted")
       router.push("/")


      }
    } catch (error:any) {
      showNotify("error", error);
       router.back()

      setCardError(error.message || 'Payment failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen mt-14 bg-gray-50 flex justify-center py-10 px-4">
      <Card shadow="sm" radius="md" withBorder className="max-w-6xl w-full">
        <div className="flex flex-col lg:flex-row space-y-10 lg:space-y-0 lg:space-x-10">
          {/* Left Side - Ticket Summary */}
          <div className="flex-[0.8] min-w-0">
            <div className="space-y-4">
              <div className="font-body">
                <div className="mb-2 font-body font-bold text-lg">
                  Ticket Summary
                </div>

                {cart?.map((val:any, index) => (
                  <div key={index} className="space-y-1 mb-2">
                    {val?.qty > 0 && (
                      <div className="flex justify-between text-md">
                        <span>
                          {val?.qty} x {val?.ticket?.ticketName} (Adult)
                        </span>
                        {val?.ticket.ticketPrice === null ? <span></span> :
                        
                        <span className="font-bold">
                          £ {val?.ticket?.ticketPrice}
                        </span>
                        }
                      </div>
                    )}
                    {val?.child_qty > 0 && (
                      <div className="flex justify-between text-md">
                        <span>
                          {val?.child_qty} x {val?.ticket?.ticketName} (Child)
                        </span>
                        <span className="font-bold">
                          £ {val?.ticket?.ticketPriceChild}
                        </span>
                      </div>
                    )}
                  </div>
                ))}

                <Divider my="sm" />

                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>£ {grandTotal?.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Checkout Form */}
          <div className="flex-[1.2] min-w-0">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-6">
                <div className="flex justify-between">
                  <div className="flex flex-col space-y-2">
                    <div className="text-lg font-body font-bold">Checkout</div>
                  </div>
                </div>

                <Divider />

               {
  cart.map((item:any, index) => {


    return (
      <div key={index} className='space-y-3'>
        <div className="text-lg font-body font-bold">
          Billing Information
        </div>

        <Group grow>
          <Controller
            name="firstName"
            control={control}
            rules={{ required: 'First Name is required' }}
            render={({ field }) => (
              <Input
                placeholder="First Name"
                {...field}
                error={errors.firstName?.message}
              />
            )}
          />
          <Controller
            name="lastName"
            control={control}
            rules={{ required: 'Last Name is required' }}
            render={({ field }) => (
              <Input
                placeholder="Last Name"
                {...field}
                error={errors.lastName?.message}
              />
            )}
          />
        </Group>

        <Group grow>
          <Controller
            name="email"
            control={control}
            rules={{ 
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            }}
            render={({ field }) => (
              <Input
                type="email"
                placeholder="Email"
                {...field}
                error={errors.email?.message}
              />
            )}
          />
          <Controller
            name="phone"
            control={control}
            rules={{ 
              required: 'Phone number is required',
              pattern: {
                value: /^\d{10}$/,
                message: 'Phone number must be 10 digits'
              }
            }}
            render={({ field }) => (
              <Input
                placeholder="Phone number"
                {...field}
                error={errors.phone?.message}
              />
            )}
          />
        </Group>

        <div className="space-y-2">
          <div className="p-3 border rounded">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                  },
                  invalid: {
                    color: '#9e2146',
                  },
                },
              }}
            />
          </div>
          {cardError && <Text size="sm" color="red">{cardError}</Text>}
        </div>

        <Text size="sm" className="text-black">
          By selecting Place Order, I agree to the terms and conditions
        </Text>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    loading={isProcessing}
                    disabled={isProcessing || !stripe || !elements}
                    className="px-3 py-1 bg-green-600 text-white font-body font-medium border border-green shadow-sm rounded-md hover:bg-green-700"
                  >
                    {isProcessing ? 'Processing...' : 'Confirm Booking'}
                  </Button>
                </div>
      </div>
      
    );
  })
  
}




                {paymentComplete && (
                  <Text size="sm" color="green" className="text-center">
                    Payment Completed
                  </Text>
                )}
              </div>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default function CheckoutPage() {
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_SECRET_KEY || 'pk_test_51M1mMkGAweZftCpMW17H1S4lySjnqL6sVvC6i4PGZWnd8t05RIM92gz1ARN5LCcFEQePoSntdQt6SnQOOnWSCBlx00F7I8g06D');

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}