import { useState } from "react";

function StudentList({ students, onEdit, onDelete }) {
    const [search, setSearch] = useState("");

    const filtered = students.filter(student =>
        `${student.name} ${student.email}`
            .toLowerCase()
            .includes(search.trim().toLowerCase())
    );

    return (
        <section className="panel">
            <h2>Student List</h2>

            <p>Total Students: {students.length}</p>

            <input
                type="search"
                placeholder="Search by name or email"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td colSpan="6">No students found.</td>
                            </tr>
                        ) : (
                            filtered.map((student, index) => (
                                <tr key={student.id}>
                                    <td>{index + 1}</td>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.age}</td>
                                    <td>{student.course}</td>
                                    <td>
                                        <div className="actions">
                                            <button
                                                onClick={() => onEdit(student)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="danger"
                                                onClick={() => onDelete(student.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default StudentList;