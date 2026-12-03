
const API = '/api/v1/marks';

let currentRecords = [];

const $ = (id) => document.getElementById(id);

const form = $('markForm');

// Get today's date in local timezone

function getToday() {
    const today = new Date();

    return new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split('T')[0];
}

// Set maximum exam date

if ($('examDate')) {
    $('examDate').max = getToday();
}

// Show alerts

function showAlert(message, type = 'success') {
    if (!$('alertArea')) return;

    $('alertArea').innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${escapeHtml(message)}
            <button type="button" class="btn-close"
                    data-bs-dismiss="alert"
                    aria-label="Close"
                    onclick="this.parentElement.remove()">
            </button>
        </div>`;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Escape HTML

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[ch]));
}

// API request

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {})
        }
    });

    if (!response.ok) {
        let message = `Request failed (${response.status})`;

        try {
            const body = await response.json();
            message = body.message || body.error || message;
        } catch (_) {}

        throw new Error(message);
    }

    if (response.status === 204) return null;

    const text = await response.text();

    return text ? JSON.parse(text) : null;
}

// Add Mark opens the same HTML page in a new tab

if ($('addMarkBtn')) {
    $('addMarkBtn').addEventListener('click', () => {
        const url = new URL(window.location.href);
        url.searchParams.set('form', 'add');

        window.open(url.toString(), '_blank');
    });
}

// Validate student name

if ($('studentName')) {
    $('studentName').addEventListener('input', function () {
        this.value = this.value.replace(/[^a-zA-Z ]/g, '');
        this.setCustomValidity('');
    });
}

// Validate marks while typing

if ($('marks')) {
    $('marks').addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 3);

        if (this.value !== '' && Number(this.value) > 100) {
            this.value = this.value.slice(0, -1);
        }

        this.setCustomValidity('');
    });
}

// Validate exam date

if ($('examDate')) {
    $('examDate').addEventListener('change', function () {
        this.max = getToday();

        if (this.value > getToday()) {
            this.setCustomValidity(
                'Future exam dates are not allowed.'
            );
        } else {
            this.setCustomValidity('');
        }
    });
}

// Result badge

function resultBadge(marks) {
    return Number(marks) >= 40
        ? '<span class="badge badge-pass">Pass</span>'
        : '<span class="badge badge-fail">Needs improvement</span>';
}

// Render records table

function renderTable(records) {
    currentRecords = records;

    const query = $('searchInput')
        ? $('searchInput').value.trim().toLowerCase()
        : '';

    const filtered = records.filter(record =>
        `${record.studentName} ${record.subject} ${record.studentId}`
            .toLowerCase()
            .includes(query)
    );

    $('marksTable').innerHTML = filtered.length
        ? filtered.map(record => `
            <tr>
                <td>${escapeHtml(record.studentId)}</td>

                <td class="fw-semibold">
                    ${escapeHtml(record.studentName)}
                </td>

                <td>${escapeHtml(record.subject)}</td>

                <td><strong>${escapeHtml(record.marks)}</strong>/100</td>

                <td>${escapeHtml(record.examDate)}</td>

                <td>${resultBadge(record.marks)}</td>

                <td class="text-nowrap">
                    <button class="btn btn-sm btn-outline-primary action-btn me-1"
                            onclick="editRecord('${escapeHtml(record.studentId)}')">
                        Edit
                    </button>

                    <button class="btn btn-sm btn-outline-danger action-btn"
                            onclick="deleteRecord('${escapeHtml(record.studentId)}')">
                        Delete
                    </button>
                </td>
            </tr>
        `).join('')
        : `
            <tr>
                <td colspan="7" class="text-center text-secondary py-4">
                    No matching records found.
                </td>
            </tr>`;

    if ($('recordCount')) {
        $('recordCount').textContent =
            `Showing ${filtered.length} of ${records.length} record(s)`;
    }

    updateStats(records);
}

// Update statistics

function updateStats(records) {
    $('totalCount').textContent = records.length;

    $('averageMarks').textContent = records.length
        ? (
            records.reduce((sum, record) =>
                sum + Number(record.marks), 0
            ) / records.length
        ).toFixed(1)
        : '0';

    $('highestMarks').textContent = records.length
        ? Math.max(...records.map(record =>
            Number(record.marks)
        ))
        : '0';
}

// Load all records

async function loadAll() {
    try {
        const records = await request(API);

        if (!Array.isArray(records)) {
            throw new Error('Invalid student records received.');
        }

        renderTable(records);

        if ($('reportLabel')) {
            $('reportLabel').textContent = 'All registered records';
        }

    } catch (error) {
        showAlert(error.message, 'danger');

        if ($('marksTable')) {
            $('marksTable').innerHTML = `
                <tr>
                    <td colspan="7" class="text-center text-danger">
                        Could not load records. Check backend and database.
                    </td>
                </tr>`;
        }
    }
}

// Reset form

function resetForm() {
    if (!form) return;

    form.reset();

    $('studentId').value = '';
    $('formTitle').textContent = 'Add Student Marks';
    $('saveBtn').textContent = 'Save Record';

    $('studentName').setCustomValidity('');
    $('marks').setCustomValidity('');
    $('examDate').setCustomValidity('');

    $('examDate').max = getToday();
}

// Save or update student

if (form) {
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const id = $('studentId').value;
        const name = $('studentName').value.trim();
        const subject = $('subject').value;
        const marksValue = $('marks').value.trim();
        const examDate = $('examDate').value;

        const marks = Number(marksValue);

        if (!/^[A-Za-z ]+$/.test(name)) {
            showAlert(
                'Student name must contain only alphabets and spaces.',
                'warning'
            );
            return;
        }

        if (!subject) {
            showAlert('Please select a subject.', 'warning');
            return;
        }

        if (
            marksValue === '' ||
            !/^\d+$/.test(marksValue) ||
            !Number.isInteger(marks) ||
            marks < 0 ||
            marks > 100
        ) {
            showAlert(
                'Marks must be a whole number between 0 and 100.',
                'warning'
            );
            return;
        }

        if (!examDate || examDate > getToday()) {
            showAlert(
                'Please select a valid exam date. Future dates are not allowed.',
                'warning'
            );
            return;
        }

        const payload = {
            studentName: name,
            subject: subject,
            marks: marks,
            examDate: examDate
        };

        try {
            $('saveBtn').disabled = true;
            $('saveBtn').textContent = id ? 'Updating...' : 'Saving...';

            await request(
                id ? `${API}/${encodeURIComponent(id)}` : API,
                {
                    method: id ? 'PUT' : 'POST',
                    body: JSON.stringify(payload)
                }
            );

            showAlert(
                id
                    ? 'Student marks updated successfully.'
                    : 'Student marks added successfully.'
            );

            resetForm();

            if (window.opener && !window.opener.closed) {
                window.opener.location.reload();
                setTimeout(() => window.close(), 800);
            } else {
                await loadAll();
            }

        } catch (error) {
            showAlert(error.message, 'danger');

        } finally {
            $('saveBtn').disabled = false;
            $('saveBtn').textContent =
                $('studentId').value ? 'Update Record' : 'Save Record';
        }
    });
}

// Edit record

window.editRecord = async (id) => {
    try {
        const record = await request(
            `${API}/${encodeURIComponent(id)}`
        );

        $('studentId').value = record.studentId;
        $('studentName').value = record.studentName;
        $('subject').value = record.subject;
        $('marks').value = record.marks;
        $('examDate').value = record.examDate;

        $('formTitle').textContent = 'Edit Student Marks';
        $('saveBtn').textContent = 'Update Record';

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    } catch (error) {
        showAlert(error.message, 'danger');
    }
};

// Custom delete confirmation modal

function showDeleteConfirmation(id) {

    document.getElementById('deleteConfirmModal')?.remove();

    const modal = document.createElement('div');

    modal.id = 'deleteConfirmModal';

    modal.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.6);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 99999;
        padding: 15px;
    `;

    modal.innerHTML = `
        <div style="
            background: white;
            width: 90%;
            max-width: 420px;
            padding: 28px;
            border-radius: 14px;
            text-align: center;
            box-shadow: 0 10px 35px rgba(0,0,0,0.25);
        ">

            <h4 style="color:#17233c; margin-bottom:15px;">
                Confirm Student Deletion
            </h4>

            <p style="color:#555;">
                Are you sure you want to delete this student?
            </p>

            <div style="
                background:#f0f4fa;
                padding:14px;
                border-radius:8px;
                margin:18px 0;
            ">
                <strong>Student ID:</strong>
                <div style="
                    color:#3157a4;
                    font-size:22px;
                    font-weight:bold;
                    margin-top:5px;
                ">
                    ${escapeHtml(id)}
                </div>
            </div>

            <p style="color:#dc3545; font-size:14px;">
                This action cannot be undone.
            </p>

            <button type="button" id="cancelDeleteBtn"
                    class="btn btn-secondary me-2">
                Cancel
            </button>

            <button type="button" id="confirmDeleteBtn"
                    class="btn btn-danger">
                Yes, Delete
            </button>

        </div>
    `;

    document.body.appendChild(modal);

    // Cancel deletion

    $('cancelDeleteBtn').addEventListener('click', () => {
        modal.remove();
    });

    // Confirm deletion

    $('confirmDeleteBtn').addEventListener('click', async () => {

        const button = $('confirmDeleteBtn');

        button.disabled = true;
        button.textContent = 'Deleting...';

        try {

            await request(
                `${API}/${encodeURIComponent(id)}`,
                {
                    method: 'DELETE'
                }
            );

            modal.remove();

            showAlert(
                `Student ID ${id} deleted successfully.`,
                'success'
            );

            await loadAll();

        } catch (error) {

            modal.remove();

            showAlert(
                `Failed to delete Student ID ${id}: ${error.message}`,
                'danger'
            );
        }
    });

    // Close when clicking outside the modal

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.remove();
        }
    });
}

// Delete record

window.deleteRecord = (id) => {
    showDeleteConfirmation(id);
};

// Reset button

if ($('resetBtn')) {
    $('resetBtn').addEventListener('click', resetForm);
}

// Show all records

if ($('allBtn')) {
    $('allBtn').addEventListener('click', loadAll);
}

// Search records

if ($('searchInput')) {
    $('searchInput').addEventListener('input', () => {
        renderTable(currentRecords);
    });
}

// Minimum marks report

if ($('thresholdBtn')) {
    $('thresholdBtn').addEventListener('click', async () => {
        const value = $('minMarks').value;

        if (
            value === '' ||
            !/^\d+$/.test(value) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            showAlert(
                'Enter minimum marks between 0 and 100.',
                'warning'
            );
            return;
        }

        try {
            const records = await request(
                `${API}/reports/threshold?${new URLSearchParams({
                    minMarks: value
                })}`
            );

            renderTable(records);

            $('reportLabel').textContent =
                `Marks greater than or equal to ${value}`;

        } catch (error) {
            showAlert(error.message, 'danger');
        }
    });
}

// Subject-wise report

if ($('subjectBtn')) {
    $('subjectBtn').addEventListener('click', async () => {
        const value = $('subjectFilter').value.trim();

        if (!value) {
            showAlert('Enter a subject name.', 'warning');
            return;
        }

        try {
            const records = await request(
                `${API}/reports/subject?${new URLSearchParams({
                    subject: value
                })}`
            );

            renderTable(records);

            $('reportLabel').textContent = `Subject: ${value}`;

        } catch (error) {
            showAlert(error.message, 'danger');
        }
    });
}

// Top scorers report

if ($('topBtn')) {
    $('topBtn').addEventListener('click', async () => {
        const value = $('topLimit').value;

        if (
            !value ||
            !/^\d+$/.test(value) ||
            Number(value) < 1 ||
            Number(value) > 100
        ) {
            showAlert(
                'Enter a top scorer limit from 1 to 100.',
                'warning'
            );
            return;
        }

        try {
            const records = await request(
                `${API}/reports/top?${new URLSearchParams({
                    limit: value
                })}`
            );

            renderTable(records);

            $('reportLabel').textContent =
                `Top ${value} scorer(s)`;

        } catch (error) {
            showAlert(error.message, 'danger');
        }
    });
}

// If opened in a new tab for adding a mark

const pageParams = new URLSearchParams(window.location.search);

if (pageParams.get('form') === 'add' && form) {
    resetForm();

    form.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Initial load

if ($('marksTable')) {
    loadAll();
}

// Refresh dashboard when returning to its tab

window.addEventListener('focus', () => {
    if ($('marksTable')) {
        loadAll();
    }
});
