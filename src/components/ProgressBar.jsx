export default function ProgressBar({ currentStep, totalSteps }) {

  return (
    <div className="flex justify-between mb-6">

      {[...Array(totalSteps)].map((_, index) => {

        const stepNumber = index + 1;

        return (
          <div
            key={stepNumber}
            className={`flex-1 text-center py-2 mx-1 rounded 
              transition-all duration-500 ease-in-out
              ${
                currentStep >= stepNumber
                  ? "bg-blue-500 text-white scale-105"
                  : "bg-gray-300 text-black"
              }`}
          >
            Step {stepNumber}
          </div>
        );

      })}

    </div>
  );
}
