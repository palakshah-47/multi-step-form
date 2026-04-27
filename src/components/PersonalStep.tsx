import type { StepComponentProps } from '../types';

export const PersonalStep = ({
	data,
	onUpdate,
}: StepComponentProps) => {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<input
				type="text"
				placeholder="First Name"
				value={data.firstName || ''}
				onChange={(e) => onUpdate('personal', { firstName: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
			<input
				type="text"
				placeholder="Last Name"
				value={data.lastName || ''}
				onChange={(e) => onUpdate('personal', { lastName: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
			<input
				type="email"
				placeholder="Email"
				value={data.email || ''}
				onChange={(e) => {
					// if (e.target.value !== '' && isValidEmail(e.target.value)) {
					onUpdate('personal', { email: e.target.value });
					// }
				}}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
		</div>
	);
};
