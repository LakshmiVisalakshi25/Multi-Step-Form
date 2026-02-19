import { useState } from "react";
import { useFormContext } from "../state/FormContext";

export default function Step1() {

  const { formData, updateField } = useFormContext();

  const [errors, setErrors] = useState({});
  const [emailChecking, setEmailChecking] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");

  // synchronous validation
  const validateField = (name, value) => {

    let error = "";

    if (!value) {
      error = "This field is required";
    } 
    else if (value.length < 2) {
      error = "Minimum 2 characters required";
    } 
    else if (value.length > 50) {
      error = "Maximum 50 characters allowed";
    }

    // email special format check
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!value) error = "Email is required";
      else if (!emailRegex.test(value)) error = "Invalid email format";
    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));

    return error; // ⭐ IMPORTANT: return error for further logic
  };

  const checkEmailAvailability = (email) => {

    setEmailChecking(true);
    setEmailStatus("");

    // simulate API call
    setTimeout(() => {

      // guideline says assume always available
      setEmailChecking(false);
      setEmailStatus("Email available");

    }, 1500);
  };

  return (
    <div>

      <h2 className="text-xl font-bold mb-4">Step 1 - Personal Information</h2>

      {/* First Name */}
      <div className="mb-4">
        <label htmlFor="firstName" className="block font-semibold">
          First Name
        </label>

        <input
          id="firstName"
          type="text"
          value={formData.firstName}
          onChange={(e) => updateField("firstName", e.target.value)}
          onBlur={(e) => validateField("firstName", e.target.value)}
          className="border p-2 w-full"
          aria-describedby="firstNameError"
        />

        {errors.firstName && (
          <p id="firstNameError" className="text-red-500">
            {errors.firstName}
          </p>
        )}
      </div>

      {/* Last Name */}
      <div className="mb-4">
        <label htmlFor="lastName" className="block font-semibold">
          Last Name
        </label>

        <input
          id="lastName"
          type="text"
          value={formData.lastName}
          onChange={(e) => updateField("lastName", e.target.value)}
          onBlur={(e) => validateField("lastName", e.target.value)}
          className="border p-2 w-full"
          aria-describedby="lastNameError"
        />

        {errors.lastName && (
          <p id="lastNameError" className="text-red-500">
            {errors.lastName}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label htmlFor="email" className="block font-semibold">
          Email
        </label>

        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => updateField("email", e.target.value)}
          onBlur={(e) => {

            const value = e.target.value;

            // Run sync validation first
            const error = validateField("email", value);

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // ONLY run async validation if email valid
            if (!error && value && emailRegex.test(value)) {
              checkEmailAvailability(value);
            } else {
              setEmailStatus(""); // clear available message
            }
          }}
          className="border p-2 w-full"
          aria-describedby="emailError"
        />

        {errors.email && (
          <p id="emailError" className="text-red-500">
            {errors.email}
          </p>
        )}

        {emailChecking && (
          <p className="text-blue-500">Checking email...</p>
        )}

        {emailStatus && (
          <p className="text-green-600">{emailStatus}</p>
        )}

      </div>

    </div>
  );
}
