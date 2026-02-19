import { renderHook, act } from "@testing-library/react";
import { FormProvider, useFormContext } from "../state/FormContext";

test("updates form field correctly", () => {

  const wrapper = ({ children }) => (
    <FormProvider>{children}</FormProvider>
  );

  const { result } = renderHook(() => useFormContext(), { wrapper });

  act(() => {
    result.current.updateField("firstName", "Lakshmi");
  });

  expect(result.current.formData.firstName).toBe("Lakshmi");

});
