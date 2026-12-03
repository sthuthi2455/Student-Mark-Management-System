const API = '/api/v1/marks';
let currentRecords = [];

const $ = (id) => document.getElementById(id);
const form = $('markForm');

function showAlert(message, type = 'success') {
  $('alertArea').innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">
    ${escapeHtml(message)}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close" onclick="this.parentElement.remove()"></button></div>`;
  window.scrollTo({top: 0, behavior: 'smooth'});
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
async function request(url, options = {}) {
  const response = await fetch(url, {headers:{'Content-Type':'application/json', ...(options.headers || {})}, ...options});
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { const body = await response.json(); message = body.message || message; } catch (_) {}
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}
function resultBadge(marks) {
  return marks >= 40 ? '<span class="badge badge-pass">Pass</span>' : '<span class="badge badge-fail">Needs improvement</span>';
}
function renderTable(records) {
  currentRecords = records;
  const query = $('searchInput').value.trim().toLowerCase();
  const filtered = records.filter(r => `${r.studentName} ${r.subject}`.toLowerCase().includes(query));
  $('marksTable').innerHTML = filtered.length ? filtered.map(r => `
    <tr>
      <td>${r.studentId}</td><td class="fw-semibold">${escapeHtml(r.studentName)}</td>
      <td>${escapeHtml(r.subject)}</td><td><strong>${r.marks}</strong>/100</td>
      <td>${escapeHtml(r.examDate)}</td><td>${resultBadge(r.marks)}</td>
      <td class="text-nowrap"><button class="btn btn-sm btn-outline-primary action-btn me-1" onclick="editRecord(${r.studentId})">Edit</button>
      <button class="btn btn-sm btn-outline-danger action-btn" onclick="deleteRecord(${r.studentId})">Delete</button></td>
    </tr>`).join('') : '<tr><td colspan="7" class="text-center text-secondary py-4">No matching records found.</td></tr>';
  $('recordCount').textContent = `Showing ${filtered.length} of ${records.length} record(s)`;
  updateStats(records);
}
function updateStats(records) {
  $('totalCount').textContent = records.length;
  $('averageMarks').textContent = records.length ? (records.reduce((sum,r)=>sum+r.marks,0)/records.length).toFixed(1) : '0';
  $('highestMarks').textContent = records.length ? Math.max(...records.map(r=>r.marks)) : '0';
}
async function loadAll() {
  try { const records = await request(API); renderTable(records); $('reportLabel').textContent = 'All registered records'; }
  catch (e) { showAlert(e.message, 'danger'); $('marksTable').innerHTML = '<tr><td colspan="7" class="text-center text-danger">Could not load records. Check that the backend and database are running.</td></tr>'; }
}
function resetForm() {
  form.reset(); $('studentId').value = ''; $('formTitle').textContent = 'Add Student Marks'; $('saveBtn').textContent = 'Save Record';
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = $('studentId').value;
  const payload = {studentName:$('studentName').value.trim(), subject:$('subject').value.trim(),
    marks:Number($('marks').value), examDate:$('examDate').value};
  if (!payload.studentName || !payload.subject || !payload.examDate || !Number.isInteger(payload.marks) || payload.marks < 0 || payload.marks > 100) {
    showAlert('Enter all fields correctly. Marks must be a whole number from 0 to 100.', 'warning'); return;
  }
  try {
    await request(id ? `${API}/${id}` : API, {method:id ? 'PUT' : 'POST', body:JSON.stringify(payload)});
    showAlert(id ? 'Student marks updated successfully.' : 'Student marks added successfully.');
    resetForm(); await loadAll();
  } catch (e) { showAlert(e.message, 'danger'); }
});
window.editRecord = async (id) => {
  try {
    const r = await request(`${API}/${id}`);
    $('studentId').value = r.studentId; $('studentName').value = r.studentName;
    $('subject').value = r.subject; $('marks').value = r.marks; $('examDate').value = r.examDate;
    $('formTitle').textContent = 'Edit Student Marks'; $('saveBtn').textContent = 'Update Record';
    window.scrollTo({top:0,behavior:'smooth'});
  } catch (e) { showAlert(e.message, 'danger'); }
};
window.deleteRecord = async (id) => {
  if (!confirm('Are you sure you want to delete this student mark record?')) return;
  try { await request(`${API}/${id}`, {method:'DELETE'}); showAlert('Record deleted successfully.'); await loadAll(); }
  catch (e) { showAlert(e.message, 'danger'); }
};
$('resetBtn').addEventListener('click', resetForm);
$('allBtn').addEventListener('click', loadAll);
$('searchInput').addEventListener('input', () => renderTable(currentRecords));
$('thresholdBtn').addEventListener('click', async () => {
  const value = $('minMarks').value;
  if (value === '' || Number(value) < 0 || Number(value) > 100) { showAlert('Enter minimum marks between 0 and 100.', 'warning'); return; }
  try { renderTable(await request(`${API}/reports/threshold?${new URLSearchParams({minMarks:value})}`)); $('reportLabel').textContent = `Marks greater than or equal to ${value}`; }
  catch(e) { showAlert(e.message, 'danger'); }
});
$('subjectBtn').addEventListener('click', async () => {
  const value = $('subjectFilter').value.trim();
  if (!value) { showAlert('Enter a subject name.', 'warning'); return; }
  try { renderTable(await request(`${API}/reports/subject?${new URLSearchParams({subject:value})}`)); $('reportLabel').textContent = `Subject: ${value}`; }
  catch(e) { showAlert(e.message, 'danger'); }
});
$('topBtn').addEventListener('click', async () => {
  const value = $('topLimit').value;
  if (!value || Number(value) < 1 || Number(value) > 100) { showAlert('Enter a top scorer limit from 1 to 100.', 'warning'); return; }
  try { renderTable(await request(`${API}/reports/top?${new URLSearchParams({limit:value})}`)); $('reportLabel').textContent = `Top ${value} scorer(s)`; }
  catch(e) { showAlert(e.message, 'danger'); }
});
loadAll();
