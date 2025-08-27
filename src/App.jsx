function MenuItem({ name, price, nutritionalInfo }) {
  return (
    <>
      <p>
        <strong>{name}</strong> | {price}
        <NutritionalInfo nutritionalInfo={nutritionalInfo} />
      </p>
    </>
  );
}

function NutritionalInfo({ nutritionalInfo }) {
  return (
    <div>
      <p>Calories: {nutritionalInfo?.calories} kcal</p>
      <p>Protein: {nutritionalInfo?.protein} g</p>
      <p>Carbs: {nutritionalInfo?.carbs} g</p>
      <p>Fat: {nutritionalInfo?.fat} g</p>
    </div>
  );
}

function Category({ title, foods }) {
  return (
    <div>
      <h2>{title}</h2>
      {foods}
    </div>
  );
}

const dessert = (
  <>
    <MenuItem
      name={"Choloate Ice Cream"}
      price={"RM 2.00"}
      nutritionalInfo={{ calories: 207, protein: 2, carbs: 33, fat: 6 }}
    />
    <MenuItem
      name={"Apple Pie"}
      price={"RM 3.00"}
      nutritionalInfo={{ calories: 270, protein: 1, carbs: 43, fat: 10 }}
    />
  </>
);
const friedChicken = (
  <>
    <MenuItem
      name={"2pcs Fried Chicken Set"}
      price={"RM 10.00"}
      nutritionalInfo={{ calories: 540, protein: 31, carbs: 35, fat: 29 }}
    />

    <MenuItem
      name={"6pcs Nuggets"}
      price={"RM 6.00"}
      nutritionalInfo={{ calories: 270, protein: 13, carbs: 16, fat: 16 }}
    />
  </>
);

function App() {
  return (
    <>
      <h1>Uncle Haris Fried Chicken</h1>
      <Category title="Fried Chicken Saver Deals" foods={friedChicken} />
      <Category title="Dessert Deals" foods={dessert} />
    </>
  );
}

export default App;
