import type { StepComponentProps } from '../types';

export const PaymentStep = ({
	data,
	onUpdate,
}: StepComponentProps) => {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<input
				type="text"
				placeholder="Card Number"
				value={data.cardNumber || ''}
				onChange={(e) => onUpdate('payment', { cardNumber: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
			<input
				type="text"
				placeholder="Expiry Date"
				value={data.expiryDate || ''}
				onChange={(e) => onUpdate('payment', { expiryDate: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
			<input
				type="text"
				placeholder="CVV"
				value={data.cvv || ''}
				onChange={(e) => onUpdate('payment', { cvv: e.target.value })}
				style={{ padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
			/>
		</div>
	);
};
