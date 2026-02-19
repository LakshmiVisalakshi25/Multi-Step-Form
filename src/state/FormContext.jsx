import { createContext, useContext, useState } from "react";

const FormContext = createContext();

export function FormProvider({ children }) {

  const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    isEmployed: "",
    companyName: "",
    jobTitle: "",
    newsletterSubscription: false,
    preferredContactMethod: ""
  };

  const [formData, setFormData] = useState(initialState);

  // update single field
  const updateField = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // reset form
  const resetForm = () => {
    setFormData(initialState);
  };

  return (
    <FormContext.Provider value={{ formData, updateField, resetForm }}>
      {children}
    </FormContext.Provider>
  );
}

export function useFormContext() {
  return useContext(FormContext);
}
