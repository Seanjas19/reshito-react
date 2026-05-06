function App() {

  const name = "Sean Hong";
  const expenses = { date: "2026-05-06", payment: "credit/debit card", description: "Apple", quantity: 10, cost: 2 };
  const totalCost = expenses.quantity * expenses.cost;

  return (
    <>
      <section>
        <h1>Hi {name}</h1>
        <p>Date: {expenses.date}</p>
        <p>Payment: {expenses.payment}</p>
        <p>Description: {expenses.description}</p>
        <p>Quantity: {expenses.quantity}</p>
        <p>Cost: ${expenses.cost}</p>
        <p>Total: ${totalCost}</p>
      </section>
    </>
  )
}

export default App;
