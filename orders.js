function checkoutProduct(productInStock) 
{let promise = new Promise((resolve, reject) => {
    console.log('Check the product availability')
    console.log('The product count is' + ProductInStock) 
})}
)
setTimeout(() => {
    if(ProductInStock > 0) (10>0)
    {
        resolve("Product is in stock... Proceed to payment.")
     }
     else {
        resolve("Product is not in stock. Cannot move to cart.")
          }
         } , return promise);



let count = 10
checkoutProduct(count)
.then((message) => {
   console.log(message)
    return "Payment is successful. Order is placed!!"
})

.then((message1) => {
   console.log(message)
    return "Order ID will be generated soon"}

.then((message1) => {
   console.log(message2)
    return "Product is in stock. Proceed to payment"})

    .catch((error) => {
        console.log(error)
      })

.finally(() => {
    console.log("Checkout process!!")
})