// Design 1: Glassmorphism Aurora - Shared Scripts

// File upload drag and drop
document.addEventListener('DOMContentLoaded', function() {
    const fileUpload = document.getElementById('fileUpload');
    if (fileUpload) {
        fileUpload.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUpload.classList.add('dragover');
        });
        fileUpload.addEventListener('dragleave', () => fileUpload.classList.remove('dragover'));
        fileUpload.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUpload.classList.remove('dragover');
        });
    }

    // Form submission
    const form = document.getElementById('applicationForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.querySelector('.btn-submit');
            btn.textContent = 'Submitting...';
            setTimeout(() => {
                btn.textContent = '✓ Application Submitted!';
                btn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
            }, 1500);
        });
    }

    // Table row selection
    const selectAllCheckbox = document.getElementById('selectAll');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', function() {
            document.querySelectorAll('.row-select').forEach(cb => cb.checked = this.checked);
            updateSelectedCount();
        });
        document.querySelectorAll('.row-select').forEach(cb => {
            cb.addEventListener('change', updateSelectedCount);
        });
    }
});

function updateSelectedCount() {
    const count = document.querySelectorAll('.row-select:checked').length;
    const countEl = document.getElementById('selectedCount');
    if (countEl) countEl.textContent = count;
}

function exportCSV() {
    alert('Exporting selected applicants to CSV...');
}

function viewApplicant(id) {
    window.location.href = 'applicant-detail.html?id=' + id;
}
