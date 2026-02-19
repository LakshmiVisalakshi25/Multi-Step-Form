import { useState } from "react";
import { useFormContext } from "../state/FormContext";

export default function Step2() {

  const { formData, updateField } = useFormContext();

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {

    let error = "";

    if (name === "isEmployed") {
      if (!value) error = "Employment status is required";
    }

    if (formData.isEmployed === "Yes") {

      if ((name === "companyName" || name === "jobTitle")) {

        if (!value) error = "This field is required";
        else if (value.length < 2) error = "Minimum 2 characters required";
        else if (value.length > 100) error = "Maximum 100 characters allowed";

      }

    }

    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  return (
    <div>

      <h2 className="text-xl font-bold mb-4">
        Step 2 - Employment Status
      </h2>

      {/* Radio Buttons */}
      <fieldset>
        <legend className="font-semibold">
          Are you employed?
        </legend>

        <label>
          <input
            type="radio"
            name="isEmployed"
            value="Yes"
            checked={formData.isEmployed === "Yes"}
            onChange={(e) => updateField("isEmployed", e.target.value)}
            onBlur={(e) => validateField("isEmployed", e.target.value)}
          />
          Yes
        </label>

        <label className="ml-4">
          <input
            type="radio"
            name="isEmployed"
            value="No"
            checked={formData.isEmployed === "No"}
            onChange={(e) => updateField("isEmployed", e.target.value)}
            onBlur={(e) => validateField("isEmployed", e.target.value)}
          />
          No
        </label>

        {errors.isEmployed && (
          <p className="text-red-500">{errors.isEmployed}</p>
        )}
      </fieldset>

      {/* CONDITIONAL FIELDS */}

      {formData.isEmployed === "Yes" && (

        <div className="mt-4">

          {/* Company Name */}
          <div className="mb-4">
            <label className="block font-semibold">
              Company Name
            </label>

            <input
              type="text"
              value={formData.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              onBlur={(e) => validateField("companyName", e.target.value)}
              className="border p-2 w-full"
            />

            {errors.companyName && (
              <p className="text-red-500">{errors.companyName}</p>
            )}
          </div>

          {/* Job Title */}
          <div>
            <label className="block font-semibold">
              Job Title
            </label>

            <input
              type="text"
              value={formData.jobTitle}
              onChange={(e) => updateField("jobTitle", e.target.value)}
              onBlur={(e) => validateField("jobTitle", e.target.value)}
              className="border p-2 w-full"
            />

            {errors.jobTitle && (
              <p className="text-red-500">{errors.jobTitle}</p>
            )}
          </div>

        </div>

      )}

    </div>
  );
}
