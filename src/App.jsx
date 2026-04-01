import ExpenseCard from "./components/ExpenseCard";
import expenses from "./data/expenses";

function App() {
  return (
    <div className="min-h-screen bg-black p-6">

      {/* TITLE */}
      <h1 className="text-3xl font-bold text-center text-white underline decoration-blue mb-10">
        Expenses
      </h1>

      {/* CARDS */}
      <div className="flex flex-wrap justify-center gap-8">
        {expenses.map((item) => (
          <ExpenseCard
            key={item.id}
            name={item.name}
            type={item.type}
            amount={item.amount}
          />
        ))}
      </div>

    </div>
  );
}

export default App;