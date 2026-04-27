export type StepData = Record<string, string>;
export type StepId = 'personal' | 'address' | 'payment' | 'review';
export type FormStepId = Exclude<StepId, 'review'>;

export type FormData = Record<FormStepId, StepData>;

export type FieldConfig = {
	key: string;
	placeholder: string;
	type?: 'text' | 'email';
	inputMode?: 'numeric' | 'text';
	autoComplete?: string;
};

export type FormStepProps = {
	stepId: FormStepId;
	data: StepData;
	fields: FieldConfig[];
	onUpdate: (stepId: FormStepId, data: StepData) => void;
};

export type ReviewStepProps = {
	formData: FormData;
};

export type StepConfig =
	| { id: FormStepId; title: string; fields: FieldConfig[] }
	| { id: 'review'; title: string };
