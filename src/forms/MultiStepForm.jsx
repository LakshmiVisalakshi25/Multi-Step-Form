import { useState } from "react";
import ProgressBar from "../components/ProgressBar";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import { useFormContext } from "../state/FormContext";
import { useNavigate } from "react-router-dom";

export default function MultiStepForm() {

  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const renderStep = () => {
    if (currentStep === 1) return <Step1 />;
    if (currentStep === 2) return <Step2 />;
    if (currentStep === 3) return <Step3 />;
  };

  const { formData } = useFormContext();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validateAllFields = () => {

    if (!formData.firstName || formData.firstName.length < 2) return false;
    if (!formData.lastName || formData.lastName.length < 2) return false;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return false;

    if (!formData.isEmployed) return false;

    if (formData.isEmployed === "Yes") {
      if (!formData.companyName || formData.companyName.length < 2) return false;
      if (!formData.jobTitle || formData.jobTitle.length < 2) return false;
    }

    if (!formData.preferredContactMethod) return false;

    return true;
  };

  const handleSubmit = async () => {

    // Prevent submit if already loading
    if (loading) return;

    // Final validation check
    if (!validateAllFields()) {
      setSubmitError("Please complete all required fields correctly.");
      return;
    }

    setSubmitError("");
    setLoading(true);

    try {

      const response = await fetch(
        `${import.meta.env.VITE_APP_API_URL}/submissions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        navigate("/confirmation");
      } else {
        setSubmitError(data.message || "Submission failed");
      }

    } catch (error) {
      setSubmitError("API error occurred");
    }

    setLoading(false);
  };

  return (
    <div className="p-10 max-w-xl mx-auto">

      <ProgressBar currentStep={currentStep} totalSteps={3} />

      {renderStep()}

      <div className="flex justify-between mt-6">

        {currentStep > 1 && (
          <button
            type="button"
            onClick={prevStep}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Back
          </button>
        )}

        {currentStep < 3 ? (
          <button
            type="button"
            onClick={nextStep}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className={`px-4 py-2 rounded text-white ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                Submitting...
              </span>
            ) : (
              "Submit"
            )}
          </button>
        )}

      </div>

      {submitError && (
        <p className="text-red-500 mt-4">{submitError}</p>
      )}

    </div>
  );
}
