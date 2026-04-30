import NavBar from './components/NavBar';
import Banner from './components/Banner';
import Greeting from './components/Greeting';
import Card from './components/Card';
import Button from './components/Button';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <NavBar />
      <Banner />
      <Greeting />
      <Card
        image="https://via.placeholder.com/200"
        title="Sample Card"
        description="This is a sample card description."
      />
      <Button text="Click Me" size="medium" style="primary" />
      <Testimonial
        quote="This app is amazing!"
        name="John Doe"
        image="https://via.placeholder.com/80"
      />
      <Footer />
    </div>
  );
}

export default App;
