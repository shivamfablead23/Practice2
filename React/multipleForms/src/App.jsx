
// import { useState } from "react";

// function App() {

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     gender: "",
//     skills: [],
//     city: "",
//     dob: "",
//     agree: false
//   });

//   const [errors, setErrors] = useState({});

//   function handleChange(e) {
//     const { name, value, checked, type, options } = e.target;

//     if (type === "select-multiple") {
//       const selected = Array.from(options)
//         .filter(option => option.selected)
//         .map(option => option.value);

//       setForm({ ...form, [name]: selected });
//     } else {
//       setForm({
//         ...form,
//         [name]: type === "checkbox" ? checked : value
//       });
//     }
//   }

//   function handleSubmit(e) {
//     e.preventDefault();

//     let newErrors = {};

//     if (!form.name.trim()) {
//       newErrors.name = "Name is required";
//     }

//     if (!form.email.includes("@")) {
//       newErrors.email = "Valid email is required";
//     }

//     if (!form.gender) {
//       newErrors.gender = "Select gender";
//     }

//     if (form.skills.length === 0) {
//       newErrors.skills = "Select at least one skill";
//     }

//     if (!form.city) {
//       newErrors.city = "Select city";
//     }

//     if (!form.dob) {
//       newErrors.dob = "Select date of birth";
//     }

//     if (!form.agree) {
//       newErrors.agree = "Please accept terms";
//     }

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length === 0) {
//       alert("Registration Successful!");
//       console.log(form);
//     }
//   }

//   return (
//     <div className="container">

//       <h2>Student Registration</h2>

//       <form onSubmit={handleSubmit}>

//         <label>Name</label>
//         <input
//           name="name"
//           value={form.name}
//           onChange={handleChange}
//           placeholder="Enter name"
//         />
//         <p>{errors.name}</p>

//         <label>Email</label>
//         <input
//           type="email"
//           name="email"
//           value={form.email}
//           onChange={handleChange}
//           placeholder="Enter email"
//         />
//         <p>{errors.email}</p>

//         <label>Gender</label>

//         <label>
//           <input
//             type="radio"
//             name="gender"
//             value="Male"
//             checked={form.gender === "Male"}
//             onChange={handleChange}
//           />
//           Male
//         </label>

//         <label>
//           <input
//             type="radio"
//             name="gender"
//             value="Female"
//             checked={form.gender === "Female"}
//             onChange={handleChange}
//           />
//           Female
//         </label>

//         <p>{errors.gender}</p>

//         <label>Select Skills</label>

//         <select
//           name="skills"
//           multiple
//           value={form.skills}
//           onChange={handleChange}
//         >
//           <option value="HTML">HTML</option>
//           <option value="CSS">CSS</option>
//           <option value="JavaScript">JavaScript</option>
//           <option value="React">React</option>
//           <option value="PHP">PHP</option>
//         </select>

//         <p>{errors.skills}</p>

//         <label>City</label>

//         <select
//           name="city"
//           value={form.city}
//           onChange={handleChange}
//         >
//           <option value="">Select City</option>
//           <option value="Surat">Surat</option>
//           <option value="Ahmedabad">Ahmedabad</option>
//           <option value="Mumbai">Mumbai</option>
//         </select>

//         <p>{errors.city}</p>

//         <label>Date of Birth</label>

//         <input
//           type="date"
//           name="dob"
//           value={form.dob}
//           onChange={handleChange}
//         />

//         <p>{errors.dob}</p>

//         <label>
//           <input
//             type="checkbox"
//             name="agree"
//             checked={form.agree}
//             onChange={handleChange}
//           />
//           I accept terms and conditions
//         </label>

//         <p>{errors.agree}</p>

//         <button type="submit">Register</button>

//       </form>
//     </div>
//   );
// }

// export default App;


import { useState } from "react";

function App() {

  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    email: "",
    college: "",
    course: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function nextStep() {
    if (step === 1 && (!form.name.trim() || !form.email.includes("@"))) {
      alert("Enter valid personal details");
      return;
    }

    if (step === 2 && (!form.college.trim() || !form.course)) {
      alert("Complete education details");
      return;
    }

    setStep(step + 1);
  }

  function previousStep() {
    setStep(step - 1);
  }

  function handleSubmit() {
    alert("Form Submitted Successfully!");
    console.log(form);
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <h3>Step {step} of 3</h3>

      {step === 1 && (
        <div>
          <h3>Personal Details</h3>

          <input
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
          />
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Education Details</h3>

          <input
            name="college"
            placeholder="College Name"
            value={form.college}
            onChange={handleChange}
          />

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            <option value="BCA">BCA</option>
            <option value="BBA">BBA</option>
            <option value="MCA">MCA</option>
          </select>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3>Review Details</h3>
          <p>Name: {form.name}</p>
          <p>Email: {form.email}</p>
          <p>College: {form.college}</p>
          <p>Course: {form.course}</p>
        </div>
      )}

      {step > 1 && (
        <button onClick={previousStep}>
          Previous
        </button>
      )}

      {step < 3 ? (
        <button onClick={nextStep}>
          Next
        </button>
      ) : (
        <button onClick={handleSubmit}>
          Submit
        </button>
      )}

    </div>
  );
}

export default App;
