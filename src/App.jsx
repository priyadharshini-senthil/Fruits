import { Routes, Route, Link, useParams } from "react-router-dom";

// --------------- FRUIT DATA -----------------
const fruits = [
  {
    name: "Apple",
    price: "₹120 / kg",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg",
    description: "Fresh red apples that are sweet and crispy."
  },
  {
    name: "Banana",
    price: "₹60 / dozen",
    img: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg",
    description: "Ripe yellow bananas full of energy."
  },
  {
    name: "Orange",
    price: "₹90 / kg",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg",
    description: "Juicy oranges rich in Vitamin C."
  }
];

// --------------- STYLES -----------------
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
  },
  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
  card: {
    width: "200px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    textAlign: "center",
    textDecoration: "none",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    color: "#333",
    transition: "0.2s",
  },
  img: {
    width: "150px",
    height: "150px",
    objectFit: "contain",
  },
  back: {
    marginTop: "20px",
    display: "inline-block",
    color: "blue",
  },
};

// --------------- HOME PAGE -----------------
function Home() {
  return (
    <div style={styles.container}>
      <h1>Fruit Shop</h1>

      <div style={styles.grid}>
        {fruits.map((fruit) => (
          <Link
            key={fruit.name}
            to={`/fruit/${fruit.name}`}
            style={styles.card}
          >
            <img src={fruit.img} alt={fruit.name} style={styles.img} />
            <h3>{fruit.name}</h3>
            <p>{fruit.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

// --------------- FRUIT DETAIL PAGE -----------------
function FruitDetail() {
  const { name } = useParams();
  const fruit = fruits.find(
    (f) => f.name.toLowerCase() === name.toLowerCase()
  );

  if (!fruit) return <h2>Fruit not found</h2>;

  return (
    <div style={styles.container}>
      <h1>{fruit.name}</h1>
      <img src={fruit.img} alt={fruit.name} style={styles.img} />
      <h2>Price: {fruit.price}</h2>
      <p>{fruit.description}</p>

      <Link to="/" style={styles.back}>← Back to Home</Link>
    </div>
  );
}

// --------------- ROUTER -----------------
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/fruit/:name" element={<FruitDetail />} />
    </Routes>
  );
}