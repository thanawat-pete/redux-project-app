import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Page from "./pages/page";
import { Provider } from "react-redux";
import { store } from "./redux/Store";
import "./index.css";

function App() {
    return (
        <Provider store={store}>
            <Navbar />
            <Page />
            <Footer />
        </Provider>
    )
}

export default App