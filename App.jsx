import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Landing from "./components/landing";
import About from "./components/about";
import ContactUs from "./components/contactus";
import Login from "./components/login";
import Register from "./components/register";
import Card from "./components/card";
import "./css/App.css";

const students = [
  {
    id: 1,
    name: "Alice Johnson",
    major: "Computer Science",
    year: "Sophomore",
    grade: "A",
  },
  { id: 2, name: "Brian Lee", major: "Business", year: "Junior", grade: "B+" },
  {
    id: 3,
    name: "Chloe Kim",
    major: "Mathematics",
    year: "Freshman",
    grade: "A-",
  },
];

function Home() {
  return (
    <>
      <Landing />
      <section className="students">
        <h2>Students</h2>
        <div className="student-list">
          {students.map((student) => (
            <Card key={student.id} student={student} />
          ))}
        </div>
      </section>
    </>
  );
}

function StudentsPage() {
  return (
    <section className="students">
      <h2>Students</h2>
      <div className="student-list">
        {students.map((student) => (
          <Card key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
