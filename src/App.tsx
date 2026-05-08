import { BrowserRouter, Route, Routes } from "react-router-dom"
import { IntroductionTemplate } from "./components/template/introductionTemplate"
import { BondSection } from "./components/template/bondTemplate"
import { CinematicQuestions } from "./components/template/questionSection"
import "./App.css";
import { CinematicBirthday } from "./components/template/whyYouTemplate";


function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          width: "100%",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        <Routes>
          <Route
            path="/"
            element={<IntroductionTemplate />}
          />

          <Route
            path="/bond"
            element={<BondSection />}
          />

          <Route
            path="/questions"
            element={<CinematicQuestions />}
          />
          <Route path="/why-you-matter" element ={<CinematicBirthday/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
