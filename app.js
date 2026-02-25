// Simple client-side auto-fill + PDF export
function $(id) { return document.getElementById(id); }

// Dynamically get all form input fields inside the card
function getFormFields() {
  return Array.from(document.querySelectorAll('#formCard input, #formCard textarea'));
}

// Auto-fill form dynamically from JSON
function autoFillFromJSON(data) {
  if (!data) return;
  const fields = getFormFields();
  fields.forEach(field => {
    const key = field.id;
    if (data[key] !== undefined) field.value = data[key];
  });
}

// Clear all form fields dynamically
function clearForm() {
  getFormFields().forEach(f => f.value = '');
}

window.addEventListener('DOMContentLoaded', () => {

  // Load sample JSON
  $('loadSample').addEventListener('click', async () => {
    try {
      const res = await fetch('sample_data.json');
      const json = await res.json();
      $('jsonInput').value = JSON.stringify(json, null, 2);
    } catch (err) {
      alert('Failed to load sample JSON: ' + err.message);
    }
  });

  // Auto-fill from JSON input
  $('autoFill').addEventListener('click', () => {
    const txt = $('jsonInput').value.trim();
    if (!txt) return alert('Paste JSON into the box or load the sample first.');
    try {
      const data = JSON.parse(txt);
      autoFillFromJSON(data);
    } catch (e) {
      alert('Invalid JSON: ' + e.message);
    }
  });

  // Clear form and JSON input
  $('clearForm').addEventListener('click', () => {
    clearForm();
    $('jsonInput').value = '';
  });

  // Export to PDF dynamically
  $('exportPdf').addEventListener('click', async () => {
    const formCard = $('formCard');
    const canvas = await html2canvas(formCard, { scale: 2 });
    const imgData = canvas.toDataURL('image/png', 1.0);
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save('filled_form.pdf');
  });

});
