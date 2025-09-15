import './App.css';
import Header from './Components/Header';
import Footer from './Components/Footer';
import TopImage from './Components/TopImage';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <Header/>
      <TopImage/>
      <h1 className=''>Discover Your Next Favorite Book Here.</h1>
      <Footer/>
    </div>
  );
}

export default App;
