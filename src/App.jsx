import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import { Home } from "./pages/home";
import { About } from "./pages/about";
const cardData = [
  {
    id: 1,
    image: "./public/pic 4.jpeg",
    heading: "This is a shoe",
    subheading: "Limited stock available",
    description:
      "lorem Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repudiandae adipisci nostrum alias animi iusto voluptates lorem Lorem ipsum dolor, sit amet lorem Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repudiandae adipisci nostrum alias animi iusto voluptates lorem Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repudiandae adipisci nostrum alias animi iusto voluptates lorem Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repudiandae adipisci nostrum alias animi iusto voluptates consectetur adipisicing elit. Repudiandae adipisci nostrum alias animi iusto voluptates magnam quas error qui fugiat et",
  },
];

function App() {
  return (
    <>
    <nav>
      <Link to="/" >Home</Link>
      <Link to="/about" >About</Link>
    </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>


      <Card />
    </>
  );
}


function Card() {
  return (
    <div>
      {cardData.map((data, i) => (
        <Cardformat key={i} data={data} />
      ))}
    </div>
  );
}

function Cardformat({ data }) {
  return (
    <div className="card">
      <div className="card-image-div">
        <img className="card-image" src={data.image} alt="" />
      </div>
      <h1>{data.heading}</h1>
      <h2>{data.subheading}</h2>
      <p>{data.description}</p>
    </div>
  );
}

export default App;
