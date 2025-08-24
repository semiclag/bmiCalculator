// === Result page logic ===

// get stored values
const kg = Number(sessionStorage.getItem('bmi_kg'));
const m = Number(sessionStorage.getItem('bmi_m'));

// show them in readonly boxes
document.querySelector('#kgDisplay').value = Number.isFinite(kg) ? kg.toFixed(2) : '';
document.querySelector('#mDisplay').value = Number.isFinite(m) ? m.toFixed(2) : '';

const calcBtn = document.querySelector('#calcBtn');
const output = document.querySelector('#output');
const nameEl = document.querySelector('#fullName');

// === Accordion ===
// accordion = box that opens/closes on click
const accBtn = document.querySelector('#accordion .acc-head');
const panel = document.querySelector('#accordion .acc-panel');
// add event listener to button
accBtn.addEventListener('click', () => {
    panel.classList.toggle('open'); // show/hide by adding a class
});

// === Calculate BMI ===
calcBtn.addEventListener('click', () => {
    if (!Number.isFinite(kg) || !Number.isFinite(m) || kg <= 0 || m <= 0) {
        output.textContent = 'Missing or invalid values. Please go back.';
        return;
    }

    const bmi = kg / (m * m);
    const bmiRounded = Number(bmi.toFixed(1)); // round 1 decimal
    const bmiInt = Math.round(bmi);            // round to nearest int

    let category = '', colorClass = '', advice = '';
    if (bmiRounded < 18.5) {
        category = 'Underweight'; colorClass = 'c-gray';
        advice = 'You are advised to eat more healthy foods and regularly check in with the doctor ';
    } else if (bmiRounded <= 24.9) {
        category = 'Normal weight'; colorClass = 'c-green';
        advice = 'Great! Keep on the good eating habit ';
    } else if (bmiRounded <= 29.9) {
        category = 'Overweight'; colorClass = 'c-amber';
        advice = 'Try exercising more and watch what you eat!!!';
    } else {
        category = 'Obesity'; colorClass = 'c-red';
        advice = 'seek immediate medical advice and pray';
    }

    const who = nameEl.value ? nameEl.value : 'Friend';

    // innerHTML
    output.innerHTML = `
    <p><strong>${who}</strong>, your BMI is:
      <span class="badge ${colorClass}">${bmiRounded}</span>
      <small class="muted"> → ${bmiInt}</small>
    </p>
    <p class="${colorClass}"><b>${category}</b></p>
    <p class="muted">${advice}</p>
  `;
});
