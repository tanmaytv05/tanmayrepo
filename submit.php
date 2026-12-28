<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit();
}

function clean_input($data) {
    return htmlspecialchars(stripslashes(trim($data)), ENT_QUOTES, 'UTF-8');
}

$fullName = clean_input($_POST['fullName'] ?? 'N/A');
$usn      = strtoupper(clean_input($_POST['usn'] ?? 'N/A'));
$email    = clean_input($_POST['email'] ?? 'N/A');
$phone    = clean_input($_POST['phone'] ?? 'N/A');
$dob      = clean_input($_POST['dob'] ?? 'N/A');
$course   = clean_input($_POST['course'] ?? 'N/A');
$gender   = clean_input($_POST['gender'] ?? 'N/A');
$address  = nl2br(clean_input($_POST['address'] ?? 'N/A'));

$skillsArray = $_POST['skills'] ?? [];
$skillsList = !empty($skillsArray) 
    ? implode(', ', array_map('clean_input', $skillsArray)) 
    : 'None specified';

$submittedAt = date("d M Y, h:i A");
$appId = "APP-" . strtoupper(substr(md5($usn . time()), 0, 6));
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Application Summary — <?php echo $usn; ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="form-header">
            <h1>Application Submitted</h1>
            <p>Reference ID: <strong><?php echo $appId; ?></strong> | <?php echo $submittedAt; ?></p>
        </div>

        <div class="output-body">
            <div class="success-badge">
                ✓ Registration details received and verified successfully.
            </div>

            <table class="details-table">
                <tr>
                    <th>Full Name</th>
                    <td><?php echo $fullName; ?></td>
                </tr>
                <tr>
                    <th>USN / Roll Number</th>
                    <td><?php echo $usn; ?></td>
                </tr>
                <tr>
                    <th>Email Address</th>
                    <td><?php echo $email; ?></td>
                </tr>
                <tr>
                    <th>Phone Number</th>
                    <td><?php echo $phone; ?></td>
                </tr>
                <tr>
                    <th>Date of Birth</th>
                    <td><?php echo $dob; ?></td>
                </tr>
                <tr>
                    <th>Gender</th>
                    <td><?php echo $gender; ?></td>
                </tr>
                <tr>
                    <th>Program / Branch</th>
                    <td><?php echo $course; ?></td>
                </tr>
                <tr>
                    <th>Technical Interests</th>
                    <td><?php echo $skillsList; ?></td>
                </tr>
                <tr>
                    <th>Permanent Address</th>
                    <td><?php echo $address; ?></td>
                </tr>
            </table>

            <div class="actions-row">
                <button onclick="window.print()" class="btn-action">Print / Save PDF</button>
                <a href="index.html" class="btn-action btn-secondary">Submit Another</a>
            </div>
        </div>
    </div>
</body>
</html>