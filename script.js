const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxCe9bNRqS5CEc0KRUG-tG9CGLQAdbee0Hhg0dfzTzu6ZeeX7Tcz6UTYYlcEMqyTJzG/exec";

$(document).ready(function () {
    $('#regForm').on('submit', async function (e) {
        e.preventDefault();
        let isValid = true;
        $('.error-msg').text('');

        const fullName = $('#fullName').val().trim();
        const usn = $('#usn').val().trim().toUpperCase();
        const email = $('#email').val().trim();
        const phone = $('#phone').val().trim();
        const dob = $('#dob').val();
        const course = $('#course').val();
        const gender = $('input[name="gender"]:checked').val();
        const address = $('#address').val().trim();
        const skills = $('input[name="skills[]"]:checked')
            .map(function () { return $(this).val(); })
            .get()
            .join(', ') || 'None specified';

        if (fullName.length < 3) {
            $('#nameError').text('Please enter your full name (at least 3 characters).');
            isValid = false;
        }
        if (usn === '') {
            $('#usnError').text('USN / Roll Number is required.');
            isValid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            $('#emailError').text('Please enter a valid email address.');
            isValid = false;
        }
        if (!/^[0-9]{10}$/.test(phone)) {
            $('#phoneError').text('Enter a valid 10-digit phone number.');
            isValid = false;
        }
        if (dob === '') {
            $('#dobError').text('Please select your date of birth.');
            isValid = false;
        }
        if (course === '') {
            $('#courseError').text('Please select a branch.');
            isValid = false;
        }
        if (!gender) {
            $('#genderError').text('Please select your gender.');
            isValid = false;
        }
        if (address.length < 5) {
            $('#addressError').text('Please enter your complete address.');
            isValid = false;
        }

        if (!isValid) return;

        const btn = $('.btn-submit');
        btn.prop('disabled', true).text('Submitting...');

        const submittedAt = new Date().toLocaleString('en-IN', {
            day: '2-digit', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit', hour12: true
        });
        const appId = 'APP-' + Math.random().toString(36).substring(2, 8).toUpperCase();

        const payload = {
            submittedAt, appId, fullName, usn, email,
            phone, dob, gender, course, skills, address
        };

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            $('.container').html(`
                <div class="form-header">
                    <h1>Application Submitted</h1>
                    <p>Reference ID: <strong>${appId}</strong> | ${submittedAt}</p>
                </div>
                <div class="output-body">
                    <div class="success-badge">
                        ✓ Registration details received and saved successfully.
                    </div>
                    <table class="details-table">
                        <tr><th>Full Name</th><td>${escapeHtml(fullName)}</td></tr>
                        <tr><th>USN / Roll Number</th><td>${escapeHtml(usn)}</td></tr>
                        <tr><th>Email Address</th><td>${escapeHtml(email)}</td></tr>
                        <tr><th>Phone Number</th><td>${escapeHtml(phone)}</td></tr>
                        <tr><th>Date of Birth</th><td>${escapeHtml(dob)}</td></tr>
                        <tr><th>Gender</th><td>${escapeHtml(gender)}</td></tr>
                        <tr><th>Program / Branch</th><td>${escapeHtml(course)}</td></tr>
                        <tr><th>Technical Interests</th><td>${escapeHtml(skills)}</td></tr>
                        <tr><th>Permanent Address</th><td>${escapeHtml(address).replace(/\n/g, '<br>')}</td></tr>
                    </table>
                    <div class="actions-row">
                        <button onclick="window.print()" class="btn-action">Print / Save PDF</button>
                        <a href="index.html" class="btn-action btn-secondary">Submit Another</a>
                    </div>
                </div>
            `);
        } catch (err) {
            alert('Something went wrong while saving your data. Please try again.');
            btn.prop('disabled', false).text('Submit Application');
        }
    });
});

function escapeHtml(text) {
    return $('<div>').text(text).html();
}