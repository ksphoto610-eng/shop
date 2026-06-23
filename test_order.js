async function testOrder() {
  try {
    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        customerName: "Test User",
        phone: "1234567890",
        productName: "Test Product",
        size: "M",
        price: 500,
        address: "123 Test St",
        paymentMethod: "Direct Order",
        status: "Pending",
      })
    });
    const data = await res.json();
    console.log("Success:", data);
  } catch (error) {
    console.error("Error:", error);
  }
}

testOrder();
