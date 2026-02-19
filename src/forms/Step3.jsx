import { useState } from "react";
import { useFormContext } from "../state/FormContext";

export default function Step3() {

  const { formData, updateField } = useFormContext();

  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {

    let error = "";

    if (name === "preferredContactMethod") {
      if (!value) {
        error = "Preferred contact method is required";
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
        Step 3 - Preferences
      </h2>

      {/* Newsletter Checkbox */}
      <div className="mb-4">

        <label className="flex items-center">

          <input
            type="checkbox"
            checked={formData.newsletterSubscription}
            onChange={(e) =>
              updateField("newsletterSubscription", e.target.checked)
            }
          />

          <span className="ml-2">
            Subscribe to Newsletter
          </span>

        </label>

      </div>

      {/* Preferred Contact Method */}
      <div>

        <label
          htmlFor="preferredContactMethod"
          className="block font-semibold"
        >
          Preferred Contact Method
        </label>

        <select
          id="preferredContactMethod"
          value={formData.preferredContactMethod}
          onChange={(e) =>
            updateField("preferredContactMethod", e.target.value)
          }
          onBlur={(e) =>
            validateField("preferredContactMethod", e.target.value)
          }
          className="border p-2 w-full"
          aria-describedby="contactError"
        >

          <option value="">Select option</option>
          <option value="Email">Email</option>
          <option value="Phone">Phone</option>
          <option value="SMS">SMS</option>

        </select>

        {errors.preferredContactMethod && (
          <p id="contactError" className="text-red-500">
            {errors.preferredContactMethod}
          </p>
        )}

      </div>

    </div>
  );
}
