import { useFormContext } from "../state/FormContext";

export default function ConfirmationPage() {

  const { formData } = useFormContext();

  return (
    <div className="p-10 max-w-xl mx-auto">

      <h1 className="text-2xl font-bold text-green-600 mb-6">
        Form submitted successfully!
      </h1>

      <h2 className="text-xl font-semibold mb-2">
        Submitted Data Summary:
      </h2>

      <ul className="border p-4 rounded space-y-2">

        <li><strong>First Name:</strong> {formData.firstName}</li>
        <li><strong>Last Name:</strong> {formData.lastName}</li>
        <li><strong>Email:</strong> {formData.email}</li>
        <li><strong>Employment:</strong> {formData.isEmployed}</li>

        {formData.isEmployed === "Yes" && (
          <>
            <li><strong>Company:</strong> {formData.companyName}</li>
            <li><strong>Job Title:</strong> {formData.jobTitle}</li>
          </>
        )}

        <li>
          <strong>Newsletter:</strong>{" "}
          {formData.newsletterSubscription ? "Yes" : "No"}
        </li>

        <li>
          <strong>Preferred Contact:</strong>{" "}
          {formData.preferredContactMethod}
        </li>

      </ul>

    </div>
  );
}
