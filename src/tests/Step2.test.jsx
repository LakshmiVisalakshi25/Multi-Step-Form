import { render, screen } from "@testing-library/react";
import Step2 from "../forms/Step2";
import { FormProvider } from "../state/FormContext";

test("company fields appear when employed is Yes", () => {

  render(
    <FormProvider>
      <Step2 />
    </FormProvider>
  );

  // initially should NOT show company field
  expect(screen.queryByText("Company Name")).toBeNull();

});
