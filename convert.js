const weightInput = document.querySelector('#weightG');
const heightInput = document.querySelector('#heightCm');
const kgOut = document.querySelector('#kgOut');
const mOut = document.querySelector('#mOut');
const toKgBtn = document.querySelector('#toKgBtn');
const toMBtn = document.querySelector('#toMBtn');
const proceedWrap = document.querySelector('#proceedWrap');
const proceedBtn = document.querySelector('#proceedBtn');
const hint = document.querySelector('#hint');


let hasKg = false;
let hasM = false;

// event listener on weight button
toKgBtn.addEventListener('click', () => {
    const g = parseFloat(weightInput.value); // change string to number
    if (Number.isFinite(g) && g > 0) { 
        const kg = g / 1000;
        kgOut.textContent = `= ${kg.toFixed(2)} kg`;
        sessionStorage.setItem('bmi_kg', String(kg));
        hasKg = true;
        maybeEnableProceed();
    } else {
        kgOut.textContent = 'Please enter a valid number of grams.';
    }
});

// event listener on height button
toMBtn.addEventListener('click', () => {
    const cm = parseFloat(heightInput.value);
    if (Number.isFinite(cm) && cm > 0) {
        const m = cm / 100;
        mOut.textContent = `= ${m.toFixed(2)} m`;
        sessionStorage.setItem('bmi_m', String(m));
        hasM = true;
        maybeEnableProceed();
    } else {
        mOut.textContent = 'Please enter a valid height in cm.';
    }
});

// show proceed only when both are ok
function maybeEnableProceed() {
    if (hasKg && hasM) {
        proceedWrap.classList.remove('hide');
        hint.remove(); // remove the tip text
    }
}

// go to result page
proceedBtn.addEventListener('click', () => {
    const kg = parseFloat(sessionStorage.getItem('bmi_kg'));
    const m = parseFloat(sessionStorage.getItem('bmi_m'));
    if (Number.isFinite(kg) && Number.isFinite(m)) {
        window.location.href = 'bmi-result.html';
    } else {
        alert('Please complete both conversions first.');
    }
});
