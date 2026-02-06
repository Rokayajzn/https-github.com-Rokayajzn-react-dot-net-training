import CartItem
    from "./cartItem.JS";
function ShoppingCart() {
    const [items, setItems] = useState([
        { name: "Apple", price: 2, quantity: 10 },
        { name: "Banana", price: 1, quantity: 12 },
        { name: "Orange", price: 1.5, quantity: 8 }
    ]);
    // 🔹 Function to handle quantity update from CartItem
    const handleUpdateQuantity = (index, newQuantity) => {
        const updatedItems = [...items];          // copy the array
        updatedItems[index].quanity = newQuantity; // update the specific item
        setItems(updatedItems);                    // update state
    };

   const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

    return (
        <div>
            {items.map((item, index) => (
                <CartItem
                    key={index}                // unique key for each item
                    name={item.name}
                    price={item.price}
                    quantity={item.quantity}
                    onUpdateQuantity={(newQuantity) => handleUpdateQuantity(index, newQuantity)}
                />
                
            ))}
            <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
    </div>
      
    );
}

export default ShoppingCart






