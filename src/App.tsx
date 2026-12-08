import { BrowserRouter } from "react-router-dom";
import { AppShell } from "./AppShell";

const App = () => <AppShell router={(routes) => <BrowserRouter>{routes}</BrowserRouter>} />;

export default App;
