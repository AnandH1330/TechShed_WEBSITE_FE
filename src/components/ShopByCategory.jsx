// import { FiTag } from "react-icons/fi";
// import "./ShopByCategory.css";
// import iptImg from "../assets/bestsellerimg/ip13.jpeg";
// import w1 from "../assets/cetagory/Drone.jpeg";
// import c1 from "../assets/cetagory/computer.jpeg";
// import ip from "../assets/bestsellerimg/Apple iPad Pro.jpeg";


// const categories = [
//   { name: "Computers", image: c1 },
//   { name: "Mobile", image: iptImg },
//   { name: "Drones & Cameras", image: w1  },
// //   { name: "Sale", icon: <FiTag />, highlight: true },
//   { name: "Tablets", image:ip },
// ];

// export default function ShopByCategory() {
//   return (
//     <section className="categories">
//       <h2>Shop by Category</h2>

//       <div className="category-grid">
//         {categories.map((item, index) => (
//           <div className="category-card" key={index}>
//             <div
//               className={`circle ${item.highlight ? "highlight" : ""}`}
//             >
//               {item.icon ? (
//                 <span className="icon">{item.icon}</span>
//               ) : (
//                 <img src={item.image} alt={item.name} />
//               )}
//             </div>

//             <p>{item.name}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }



import { FiTag } from "react-icons/fi";
import "./ShopByCategory.css";
import iptImg from "../assets/bestsellerimg/ip13.jpeg";
import w1 from "../assets/cetagory/Drone.jpeg";
import c1 from "../assets/cetagory/computer.jpeg";
import t1 from "../assets/cetagory/t2.jpeg";
import aw from "../assets/cetagory/watch11.jpeg";
import e from "../assets/cetagory/Earphone.jpeg";
import tv from "../assets/cetagory/tv2.jpeg";
import s from "../assets/cetagory/speaker.jpeg";
import sr from "../assets/cetagory/sring.jpeg";
import pb from "../assets/cetagory/powerbank.jpeg";


const categories = [
  { name: "Computers", image: c1 },
  { name: "Mobile", image: iptImg },
  { name: "Drones & Cameras", image: w1 },
  { name: "Tablets", image: t1 },
  { name: "Smartwatches", image: aw },
  { name: "Earphones", image: e },
  { name: "Televisions", image: tv },
  { name: "Speakers", image: s },
  { name: "Smart Rings", image: sr },
  { name: "Power Banks", image: pb },
];

export default function ShopByCategory() {
  return (
    <section className="categories">
      <div className="c-container">
      <h2>Shop by Category</h2>

      <div className="category-grid">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <div
              className="circle"
              style={{
                backgroundImage: `url(${item.image})`,
              }}
            />

            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
    </section >
  );
}
