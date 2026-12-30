import { useState, useEffect } from "react";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
    const [students, setStudents] = useState(() => {
        try {
            const saved = JSON.parse(
                localStorage.getItem("students") || "[]"
            );
            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    });

    const [editing, setEditing] = useState(null);

    useEffect(() => {
        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );
    }, [students]);

    function saveStudent(data) {
        if (editing) {
            setStudents(previous =>
                previous.map(student =>
                    student.id === editing.id
                        ? { ...data, id: student.id }
                        : student
                )
            );
            setEditing(null);
        } else {
            setStudents(previous => [
                ...previous,
                { ...data, id: crypto.randomUUID() }
            ]);
        }
    }

    function deleteStudent(id) {
        if (window.confirm("Delete this student?")) {
            setStudents(previous =>
                previous.filter(student => student.id !== id)
            );

            if (editing?.id === id) {
                setEditing(null);
            }
        }
    }

    return (
        <>
            <Header />

            <main className="container">
                <StudentForm
                    onSave={saveStudent}
                    editing={editing}
                    onCancel={() => setEditing(null)}
                />

                <StudentList
                    students={students}
                    onEdit={setEditing}
                    onDelete={deleteStudent}
                />
            </main>
        </>
    );
}

export default App;