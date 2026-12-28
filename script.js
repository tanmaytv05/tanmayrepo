$(document).ready(function () {
    $('#regForm').on('submit', function (e) {
        let isValid = true;
        $('.error-msg').text('');

        const fullName = $('#fullName').val().trim();
        const usn = $('#usn').val().trim();
        const email = $('#email').val().trim();
        const phone = $('#phone').val().trim();
        const dob = $('#dob').val();
        const course = $('#course').val();
        const gender = $('input[name="gender"]:checked').val();
        const address = $('#address').val().trim();

        if (fullName.length < 3) {
            $('#nameError').text('Please enter your full name (at least 3 characters).');
            isValid = false;
        }
        if (usn === '') {
            $('#usnError').text('USN / Roll Number is required.');
            isValid = false;
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            $('#emailError').text('Please enter a valid email address.');
            isValid = false;
        }
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phone)) {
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

        if (!isValid) {
            e.preventDefault();
        }
    });
});