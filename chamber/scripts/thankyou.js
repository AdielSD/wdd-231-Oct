const params = new URLSearchParams(window.location.search);
const firstName = params.get('firstName');
const lastName = params.get('lastName');
const email = params.get('email');
const phone = params.get('phone');
const businessName = params.get('businessName');
const timestamp = params.get('timestamp');

document.getElementById('firstName').textContent = firstName;
document.getElementById('lastName').textContent = lastName;
document.getElementById('email').textContent = email;
document.getElementById('phone').textContent = phone;
document.getElementById('businessName').textContent = businessName;
document.getElementById('timestamp').textContent = timestamp;

