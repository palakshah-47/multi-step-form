import type { ReviewStepProps } from '../types';

export const ReviewStep = ({ formData }: ReviewStepProps) => (
	<div className="form-step">
		<h2>Review Your Information</h2>
		<div>
			<h3>Personal Information</h3>
			<p>First Name: {formData.personal.firstName}</p>
			<p>Last Name: {formData.personal.lastName}</p>
			<p>Email: {formData.personal.email}</p>
		</div>
		<div>
			<h3>Address Information</h3>
			<p>Street: {formData.address.street}</p>
			<p>City: {formData.address.city}</p>
			<p>State: {formData.address.state}</p>
		</div>
		<div>
			<h3>Payment Information</h3>
			<p>Card Number: {formData.payment.cardNumber}</p>
			<p>Expiry Date: {formData.payment.expiryDate}</p>
			<p>CVV: {formData.payment.cvv}</p>
		</div>
	</div>
);
