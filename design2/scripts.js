// Design 2: Corporate Elegance - Scripts
document.addEventListener('DOMContentLoaded', function() {
    // File upload
    const fileUpload = document.getElementById('fileUpload');
    if (fileUpload) {
        fileUpload.addEventListener('dragover', e => { e.preventDefault(); fileUpload.style.borderColor = '#f59e0b'; });
        fileUpload.addEventListener('dragleave', () => fileUpload.style.borderColor = 'rgba(255,255,255,0.15)');
        fileUpload.addEventListener('drop', e => { e.preventDefault(); fileUpload.style.borderColor = 'rgba(255,255,255,0.15)'; });
    }

    // Form submission
    const form = document.getElementById('applicationForm');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = document.querySelector('.btn-submit');
            btn.textContent = 'Submitting...';
            setTimeout(() => {
                btn.textContent = '✓ Submitted!';
                btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            }, 1500);
        });
    }

    // Select all checkbox
    const selectAll = document.getElementById('selectAll');
    if (selectAll) {
        selectAll.addEventListener('change', function() {
            document.querySelectorAll('.row-select').forEach(cb => cb.checked = this.checked);
            updateCount();
        });
        document.querySelectorAll('.row-select').forEach(cb => cb.addEventListener('change', updateCount));
    }
});

function updateCount() {
    const count = document.querySelectorAll('.row-select:checked').length;
    const el = document.getElementById('selectedCount');
    if (el) el.textContent = count;
}

function exportCSV() { alert('Exporting to CSV...'); }
function viewApplicant(id) { window.location.href = 'applicant-detail.html?id=' + id; }
