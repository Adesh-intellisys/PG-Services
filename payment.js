
function showForm(method) {
  const forms = document.querySelectorAll('.payment-form');
  forms.forEach(form => form.classList.add('hidden'));
  document.getElementById(method).classList.remove('hidden');
}