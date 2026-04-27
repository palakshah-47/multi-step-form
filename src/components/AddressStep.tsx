import type { StepComponentProps } from '../types';

export const AddressStep = ({
	data,
	onUpdate,
}: StepComponentProps) => {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<input
				type="text"
				placeholder="Street"
				value={data.street || ''}
				onChange={(e) => onUpdate('address', { street: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
			<input
				type="text"
				placeholder="City"
				value={data.city || ''}
				onChange={(e) => onUpdate('address', { city: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
			<input
				type="text"
				placeholder="State"
				value={data.state || ''}
				onChange={(e) => onUpdate('address', { state: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
		</div>
	);
};
