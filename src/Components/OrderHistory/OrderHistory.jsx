import React from 'react'
import { motion } from 'framer-motion'


export default function OrderHistory({order}) {
  return (
   <>
   
   
   
      <motion.div
              key={order._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-md p-6  my-5 hover:shadow-lg transition"
            >
              <div className="flex flex-wrap justify-between  items-center border-b pb-4 mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    Order #{order.id || order._id}
                  </h2>
                  <p className="text-gray-500">
                    Date: {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      order.isDelivered
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {order.isDelivered ? 'Delivered' : 'In Transit'}
                  </span>
                  <span
                    className={`ml-2 inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      order.isPaid
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {order.isPaid ? 'Paid' : 'Unpaid'}
                  </span>
                </div>
              </div>

              {/* Products */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {order.cartItems?.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center bg-gray-50 rounded-xl p-3"
                  >
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="ml-4">
                      <p className="font-medium text-gray-800">
                        {item.product.title}
                      </p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.count}
                      </p>
                      <p className="text-sm text-gray-700 font-semibold">
                        {item.price} EGP
                      </p>
                      <p className="text-sm text-gray-500">
                        Total: {item.price * item.count} EGP
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-6 flex justify-between items-center border-t pt-4">
                <div>
                  <p className="text-gray-600 text-sm">
                    Payment Method: {order.paymentMethodType}
                  </p>
                  <p className="text-gray-600 text-sm">
                    Total: <span className="font-semibold">{order.totalOrderPrice} EGP</span>
                  </p>
                </div>
               
              </div>
            </motion.div>
   
   </>
  )
}
