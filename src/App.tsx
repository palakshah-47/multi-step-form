import { useState } from "react";

import "./App.css";
import { useMultiStepForm } from "./hooks/useMultiStepForm";
import { FormStep } from "./components/FormStep";
import { ReviewStep } from "./components/ReviewStep";
import type { FormData, FormStepId, StepConfig, StepData } from "./types";

const STEPS: StepConfig[] = [
  {
    id: "personal",
    title: "Personal",
    fields: [
      {
        key: "firstName",
        placeholder: "First Name",
        autoComplete: "given-name"
      },
      {
        key: "lastName",
        placeholder: "Last Name",
        autoComplete: "family-name"
      },
      {
        key: "email",
        placeholder: "Email",
        type: "email",
        autoComplete: "email"
      }
    ]
  },
  {
    id: "address",
    title: "Address",
    fields: [
      { key: "street", placeholder: "Street", autoComplete: "street-address" },
      { key: "city", placeholder: "City", autoComplete: "address-level2" },
      { key: "state", placeholder: "State", autoComplete: "address-level1" }
    ]
  },
  {
    id: "payment",
    title: "Payment",
    fields: [
      {
        key: "cardNumber",
        placeholder: "Card Number",
        inputMode: "numeric",
        autoComplete: "cc-number"
      },
      { key: "expiryDate", placeholder: "Expiry Date", autoComplete: "cc-exp" },
      {
        key: "cvv",
        placeholder: "CVV",
        inputMode: "numeric",
        autoComplete: "cc-csc"
      }
    ]
  },
  { id: "review", title: "Review" }
];

function App() {
  const { currentStepIndex, isFirstStep, isLastStep, back, next, goTo } =
    useMultiStepForm(STEPS);
  const currentStep = STEPS[currentStepIndex];
  const [formData, setFormData] = useState<FormData>({
    personal: {},
    address: {},
    payment: {}
  });

  const updateFormData = (stepId: FormStepId, data: StepData) => {
    setFormData((prev) => ({
      ...prev,
      [stepId]: {
        ...prev[stepId],
        ...data
      }
    }));
  };

  const handleSubmit = () => {
    alert("Form submitted! Data: " + JSON.stringify(formData, null, 2));
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "0 auto",
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 20
      }}
    >
      <h1>Multi-Step Form</h1>
      {/* Step indicator */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 32 }}>
        {STEPS.map((step, i) => (
          <div
            key={step.id}
            style={{ display: "flex", flex: 1, alignItems: "center" }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
              }}
            >
              <div
                onClick={() => i < currentStepIndex && goTo(i)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: i <= currentStepIndex ? "#3b82f6" : "#e5e7eb",
                  color: i <= currentStepIndex ? "white" : "#9ca3af",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  cursor: i < currentStepIndex ? "pointer" : "default",
                  fontSize: 14
                }}
              >
                {i < currentStepIndex ? "✓" : i + 1}
              </div>
              <span
                style={{
                  fontSize: 11,
                  marginTop: 4,
                  color: i === currentStepIndex ? "#3b82f6" : "#9ca3af"
                }}
              >
                {step.title}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 2,
                  background: i < currentStepIndex ? "#3b82f6" : "#e5e7eb",
                  margin: "0 4px",
                  marginBottom: 20
                }}
              />
            )}
          </div>
        ))}
      </div>
      <div style={{ padding: 20, border: "1px solid #ccc", borderRadius: 4 }}>
        <h3>
          Step {currentStepIndex + 1} of {STEPS.length}: {currentStep.title}
        </h3>
        {currentStep.id === "review" ? (
          <ReviewStep formData={formData} />
        ) : (
          <FormStep
            stepId={currentStep.id}
            data={formData[currentStep.id]}
            fields={currentStep.fields}
            onUpdate={updateFormData}
          />
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 20
          }}
        >
          {!isFirstStep && <button onClick={back}>Back</button>}
          {!isLastStep && <button onClick={next}>Next</button>}
          {isLastStep && <button onClick={handleSubmit}>Submit</button>}
        </div>
      </div>
    </div>
  );
}

export default App;

