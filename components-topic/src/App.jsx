import { Component } from "react";
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";
import HomePage from "./pages/HomePage";

class App extends Component {
    render() {
        return (
            <>
                <Navbar />
                <HomePage/>
                <Footer />
            </>
        )
    }
}
export default App;