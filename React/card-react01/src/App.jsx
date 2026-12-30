// import react from 'react';
// import {Bookmark} from 'lucide-react';


// const App = () => {
//   return(
//   <div className="parent">
//     <div className="card">
//       <div className="top">
//         <img src="https://thumbs.dreamstime.com/b/user-sign-icon-person-symbol-human-avatar-rich-man-84519083.jpg" alt="error" />
//         <button><Bookmark /></button>
//       </div>
//       <div className="center">
//         <h3>User <span>5 days ago</span></h3>
//         <h2>Senior ui/ux designer</h2>
//         <div>
//           <h4>Part Time</h4>
//           <h4>Permanent</h4>
//         </div>
//       </div>
//       <div className="bottom">
//       <div>$120/hrs</div>
//       <p>Surat , Gujarat India</p>
//       <button>Apply now</button>
//       </div>
//     </div>
//   </div>
//   )
// }

// export default App ;

import ProductCard from './ProductCard';
import './App.css';
function App() {

    return (
        <div>

            <h1>Our Products..</h1>

            <ProductCard
                name="Laptop"
                price={45000}
            />

            <ProductCard
                name="Mobile"
                price={15000}
            />

            <ProductCard
                name="Keyboard"
                price={1200}
            />

            <ProductCard
                name="Monitor"
                price={32000}
            />

            <ProductCard
                name="Dongle"
                price={1000}
            />

        </div>
    );

}

export default App;