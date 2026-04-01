const ExpenseCard = ({ name, type, amount }) => {
  return (
    <div className="w-40 h-40 bg-pink-500 text-white 
                    rounded-full flex flex-col justify-center items-center 
                    shadow-lg hover:scale-110 transition duration-300">

      <h2 className="text-lg font-bold">{name}</h2>
      <p className="text-xs">{type}</p>
      <p className="text-sm font-semibold">{amount} RWF</p>

    </div>
  );
};

export default ExpenseCard;