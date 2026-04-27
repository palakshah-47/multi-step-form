import type { ComponentType } from 'react';

export type FieldValue = string | number | readonly string[];
export type StepData = Record<string, FieldValue>;
export type StepId = 'personal' | 'address' | 'payment' | 'review';
export type FormStepId = Exclude<StepId, 'review'>;

export type FormData = Record<FormStepId, StepData>;

export type StepComponentProps = {
	data: StepData;
	formData: FormData;
	onUpdate: (stepId: FormStepId, data: StepData) => void;
};

export type StepConfig = {
	id: StepId;
	title: string;
	component: ComponentType<StepComponentProps>;
};

