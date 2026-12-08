import './App.css'
import cat from './assets/cat.jpg';
function App() {

  const yourName = "Leo Perrius";

  const currentYear = 2026;

  const favoriteColor = "Purple";
  
  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>
      <ul>
        <li>One thing I'm excited to build with react is more webpages</li>
        <li>Another thing I'm excited to build is actual websites</li>
        <li>The last thing I'm excited to build is things inside a terminal cause it feels more like actual coding</li>
      </ul>

      <img src={cat} alt="A cute cat" />
      <p>My favorite color is {favoriteColor}.</p>
    </div>

  );

}


export default App;
