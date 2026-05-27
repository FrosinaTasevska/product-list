type ItemProps = {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
};

export function Item({ name, category, price, inStock }: ItemProps) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{category}</p>
      <p>${price}</p>
      <p className={inStock ? "stock in" : "stock out"}>
        {inStock ? "🟢 In stock" : "🔴 Out of stock"}
        </p>
    </div>
  );
}