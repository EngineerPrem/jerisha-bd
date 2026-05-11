import { BrowserRouter, Route, Routes } from "react-router-dom"
import { IntroductionTemplate } from "./components/template/introductionTemplate"
import { MemoriesTemplate } from "./components/template/bondTemplate"
import { QuestionsPage } from "./components/template/questionSection"
import "./App.css";
import { BirthdayRevealTemplate } from "./components/template/birthdayRevealTemplate";
import { Message } from "./components/template/finalMessage";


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
            path="/memories"
            element={<MemoriesTemplate />}
          />

          <Route
            path="/questions"
            element={<QuestionsPage />}
          />
          <Route path="/birthdayreveal" element ={<BirthdayRevealTemplate/>}/>

          <Route path="/finalMessage" element ={<Message/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
