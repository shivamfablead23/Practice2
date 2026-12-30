import { useState, useEffect } from "react";

const emptyForm = {
    name: "",
    email: "",
    age: "",
    course: ""
};

function StudentForm({ onSave, editing, onCancel }) {
    const [form, setForm] = useState(emptyForm);

    useEffect(() => {
        setForm(editing || emptyForm);
    }, [editing]);

    function handleChange(e) {
        const { name, value } = e.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!form.name.trim() || !form.course.trim()) {
            return;
        }

        onSave({
            ...form,
            name: form.name.trim(),
            course: form.course.trim(),
            email: form.email.trim(),
            age: Number(form.age)
        });

        setForm(emptyForm);
    }

    return (
        <section className="panel">
            <h2>{editing ? "Edit Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <label>
                    Name
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter student name"
                        required
                    />
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                        required
                    />
                </label>

                <label>
                    Age
                    <input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        min="1"
                        max="120"
                        required
                    />
                </label>

                <label>
                    Course
                    <input
                        name="course"
                        value={form.course}
                        onChange={handleChange}
                        placeholder="Enter course"
                        required
                    />
                </label>

                <div className="actions">
                    <button type="submit">
                        {editing ? "Update Student" : "Add Student"}
                    </button>

                    {editing && (
                        <button
                            type="button"
                            className="secondary"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </section>
    );
}

export default StudentForm;