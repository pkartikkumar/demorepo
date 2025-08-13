
document.getElementById('calculate-btn').addEventListener('click', function() {
	const weight = parseFloat(document.getElementById('weight').value);
	const height = parseFloat(document.getElementById('height').value);
	const resultDiv = document.getElementById('result');

	if (!weight || !height || weight <= 0 || height <= 0) {
		resultDiv.textContent = 'Please enter valid weight and height.';
		return;
	}

	// Convert height from cm to meters
	const heightM = height / 100;
	const bmi = weight / (heightM * heightM);
	let category = '';
	if (bmi < 18.5) {
		category = 'Underweight';
	} else if (bmi < 24.9) {
		category = 'Normal weight';
	} else if (bmi < 29.9) {
		category = 'Overweight';
	} else {
		category = 'Obese';
	}
	resultDiv.textContent = `Your BMI is ${bmi.toFixed(2)} (${category})`;
});
