import { useState } from 'react';
import type { StepConfig } from '../types';

export const useMultiStepForm = (steps: StepConfig[]) => {
	const [currentStepIndex, setCurrentStepIndex] = useState(0);

	const next = () => {
		setCurrentStepIndex((i) => {
			if (i >= steps.length - 1) return i;
			return i + 1;
		});
	};

	const back = () => {
		setCurrentStepIndex((i) => {
			if (i <= 0) return i;
			return i - 1;
		});
	};

	const goTo = (index: number) => {
		if (index < 0 || index >= steps.length) return;
		setCurrentStepIndex(index);
	};

	const isFirstStep = currentStepIndex === 0;
	const isLastStep = currentStepIndex === steps.length - 1;

	return {
		steps,
		currentStepIndex,
		step: steps[currentStepIndex],
		isFirstStep,
		isLastStep,
		back,
		next,
		goTo,
	};
};
