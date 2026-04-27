import { useState } from 'react';

import './App.css';
import { useMultiStepForm } from './hooks/useMultiStepForm';
import { AddressStep } from './components/AddressStep';
import { PersonalStep } from './components/PersonalStep';
import { PaymentStep } from './components/PaymentStep';
import { ReviewStep } from './components/ReviewStep';
import type { FormData, FormStepId, StepConfig, StepData } from './types';

const STEPS: StepConfig[] = [
	{ id: 'personal', title: 'Personal', component: PersonalStep },
	{ id: 'address', title: 'Address', component: AddressStep },
	{ id: 'payment', title: 'Payment', component: PaymentStep },
	{ id: 'review', title: 'Review', component: ReviewStep },
];

function App() {
	const { steps, currentStepIndex, isFirstStep, isLastStep, back, next, goTo } =
		useMultiStepForm(STEPS);
	const currentStep = STEPS[currentStepIndex];
	const [formData, setFormData] = useState<FormData>({
		personal: {},
		address: {},
		payment: {},
	});

	const updateFormData = (stepId: FormStepId, data: StepData) => {
		setFormData((prev) => ({
			...prev,
			[stepId]: {
				...prev[stepId],
				...data,
			},
		}));
	};

	const handleSubmit = () => {
		alert('Form submitted! Data: ' + JSON.stringify(formData, null, 2));
	};

	const StepComponent = STEPS[currentStepIndex].component;
	const currentStepData = currentStep.id === 'review' ? {} : formData[currentStep.id];

	return (
		<div
			style={{
				maxWidth: 400,
				margin: '0 auto',
				padding: 20,
				display: 'flex',
				flexDirection: 'column',
				gap: 20,
				position: 'relative',
			}}
		>
			<h1>Multi-Step Form</h1>
			{/* Step indicator */}
			<div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
				{STEPS.map((step, i) => (
					<div key={step.id} style={{ display: 'flex', flex: 1, alignItems: 'center' }}>
						<div
							style={{
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
							}}
						>
							<div
								onClick={() => i < currentStepIndex && goTo(i)}
								style={{
									width: 36,
									height: 36,
									borderRadius: '50%',
									background: i <= currentStepIndex ? '#3b82f6' : '#e5e7eb',
									color: i <= currentStepIndex ? 'white' : '#9ca3af',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontWeight: 'bold',
									cursor: i < currentStepIndex ? 'pointer' : 'default',
									fontSize: 14,
								}}
							>
								{i < currentStepIndex ? '✓' : i + 1}
							</div>
							<span
								style={{
									fontSize: 11,
									marginTop: 4,
									color: i === currentStepIndex ? '#3b82f6' : '#9ca3af',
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
									background: i < currentStepIndex ? '#3b82f6' : '#e5e7eb',
									margin: '0 4px',
									marginBottom: 20,
								}}
							/>
						)}
					</div>
				))}
			</div>
			<div
				style={{
					position: 'absolute',
					top: 200,
					left: 5,
					display: 'flex',
					gap: 5,
					justifyContent: 'flex-end',
					width: '100%',
				}}
			>
				{currentStepIndex + 1} / {steps.length}
			</div>
			<div style={{ padding: 20, border: '1px solid #ccc', borderRadius: 4 }}>
				<h3>
					{' '}
					Step {currentStepIndex + 1}: {currentStep?.title}
				</h3>
				<StepComponent
					data={currentStepData}
					formData={formData}
					onUpdate={updateFormData}
				/>
				<div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
					{!isFirstStep && <button onClick={back}>Back</button>}
					{!isLastStep && <button onClick={next}>Next</button>}
					{isLastStep && <button onClick={handleSubmit}>Submit</button>}
				</div>
			</div>
		</div>
	);
}

export default App;

