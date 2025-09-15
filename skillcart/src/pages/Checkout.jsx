import React from 'react'

const Checkout = () => {
  return (
    <> <div className="p-8 text-center">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <p className="mb-6">You are about to purchase 2 courses.</p>
      <button className="bg-purple-500 text-white px-6 py-3 rounded hover:bg-purple-600">
        Pay with Razorpay
      </button>
    </div></>
  )
}

export default Checkout