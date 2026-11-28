import ReactDOM from "react-dom/client";
import App from "./App";
import store from './store'
import { Provider } from 'react-redux'
import { BrowserRouter as Router } from 'react-router-dom'
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes"

ReactDOM.createRoot(document.getElementById("root")).render(
    <Router>
        <Provider store={store}>
            <Theme>
                <App />
            </Theme>
        </Provider>
    </Router>
);
