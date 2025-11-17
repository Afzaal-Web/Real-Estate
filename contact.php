<?php

// --- reCAPTCHA v3 configuration ---
// Prefer environment variables for secrets to avoid committing them to source control.
// Set RECAPTCHA_SITE_KEY and RECAPTCHA_SECRET_KEY in the system (see README / instructions below).
$recaptcha_site_key   = getenv('RECAPTCHA_SITE_KEY') ?: '6LdAIw8sAAAAALwiw0AKCbmwuQbq_S_VgZFKZJz5';
$recaptcha_secret_key = getenv('RECAPTCHA_SECRET_KEY') ?: '6LdAIw8sAAAAAG3o8Sz9XBegel2T545TM5GQRzp4';


use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

$successMsg = '';
$errorMsg = '';

/**
 * Verify reCAPTCHA v3 token with Google
 * Returns array with keys: success(bool), score(float), action(string), hostname(string), error-codes(array)
 */
function verify_recaptcha_v3(string $token, string $secret, string $expected_action = 'contact', float $threshold = 0.5)
{
  if (empty($token)) {
    return ['success' => false, 'score' => 0.0, 'action' => '', 'hostname' => '', 'error-codes' => ['missing-input-response']];
  }

  $url = 'https://www.google.com/recaptcha/api/siteverify';
  $data = http_build_query([
    'secret' => $secret,
    'response' => $token,
    'remoteip' => $_SERVER['REMOTE_ADDR'] ?? null,
  ]);

  $opts = [
    'http' => [
      'method'  => 'POST',
      'header'  => "Content-type: application/x-www-form-urlencoded\r\n",
      'content' => $data,
      'timeout' => 10,
    ],
  ];

  $context  = stream_context_create($opts);
  $result = @file_get_contents($url, false, $context);
  if ($result === false) {
    return ['success' => false, 'score' => 0.0, 'action' => '', 'hostname' => '', 'error-codes' => ['request-failed']];
  }

  $json = json_decode($result, true);
  if (!is_array($json)) {
    return ['success' => false, 'score' => 0.0, 'action' => '', 'hostname' => '', 'error-codes' => ['invalid-json']];
  }

  $success = !empty($json['success']);
  $score = isset($json['score']) ? (float)$json['score'] : 0.0;
  $action = $json['action'] ?? '';
  $hostname = $json['hostname'] ?? '';
  $errors = $json['error-codes'] ?? [];

  // Consider valid only if success, action matches and score >= threshold
  $passed = $success && $action === $expected_action && $score >= $threshold;

  return ['success' => $passed, 'score' => $score, 'action' => $action, 'hostname' => $hostname, 'error-codes' => $errors];
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $name = trim($_POST['name'] ?? '');
  $email = trim($_POST['email'] ?? '');
  $message = trim($_POST['message'] ?? '');
  $recaptcha_token = trim($_POST['recaptcha_token'] ?? '');

  if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
    $errorMsg = 'Please fill in all fields with valid information.';
  } else {
    // Verify reCAPTCHA v3 (action: 'contact') with a reasonable threshold (0.5)
    $rec = verify_recaptcha_v3($recaptcha_token, $recaptcha_secret_key, 'contact', 0.5);
    if (empty($rec) || !$rec['success']) {
      // Optionally include score or error info for debugging, but keep user-facing message generic
      $errorMsg = 'reCAPTCHA verification failed or score too low. Please try again.';
    } else {
      // Passed reCAPTCHA - proceed to send email
      $mail = new PHPMailer(true);
      try {
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'etech.afzaal@gmail.com';
        $mail->Password = 'cble xmvu mhiw xdcp';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;
        // Use authenticated address as From; set Reply-To to the sender
        $mail->setFrom('etech.afzaal@gmail.com', 'Website Contact');
        $mail->addReplyTo($email, $name);
        $mail->addAddress('etech.sarmad@gmail.com', 'Customer Service');
        $mail->addCC('afzaalbscs240@gmail.com', 'CC Email');
        $mail->CharSet = 'UTF-8';
        $mail->Subject = 'Website Contact Form Submission';
        $mail->isHTML(true);
        $safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
        $safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
        $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
        $mail->Body = "\n";
        $mail->Body .= "        <div style=\"font-family:Segoe UI,Roboto,Arial,sans-serif;background:#0b1020;padding:24px;color:#e8ecff\">\n";
        $mail->Body .= "          <div style=\"max-width:560px;margin:0 auto;background:#121834;border:1px solid rgba(124,134,165,.18);border-radius:12px;overflow:hidden\">\n";
        $mail->Body .= "            <div style=\"padding:16px 18px;background:linear-gradient(90deg,#5b8cff,#7ad0ff);color:#fff;font-weight:700\">ASN Properties DHA Lahore</div>\n";
        $mail->Body .= "            <div style=\"padding:18px\">\n";
        $mail->Body .= "              <h2 style=\"margin:0 0 10px;color:#dbe4ff;font-size:18px\">New contact form submission</h2>\n";
        $mail->Body .= "              <table role=\"presentation\" cellspacing=\"0\" cellpadding=\"0\" style=\"width:100%;color:#cfe0ff\"> \n";
        $mail->Body .= "                <tr><td style=\"padding:6px 0;width:120px;color:#aab3da\">Name</td><td style=\"padding:6px 0\"><strong style=\"color:#e9eeff\">{$safeName}</strong></td></tr>\n";
        $mail->Body .= "                <tr><td style=\"padding:6px 0;color:#aab3da\">Email</td><td style=\"padding:6px 0\"><a href=\"mailto:{$safeEmail}\" style=\"color:#7ad0ff\">{$safeEmail}</a></td></tr>\n";
        $mail->Body .= "                <tr><td style=\"padding:10px 0;color:#aab3da;vertical-align:top\">Message</td><td style=\"padding:10px 0;color:#e8ecff\">{$safeMessage}</td></tr>\n";
        $mail->Body .= "              </table>\n";
        $mail->Body .= "            </div>\n";
        $mail->Body .= "            <div style=\"padding:12px 18px;color:#9aa4d0;border-top:1px solid rgba(124,134,165,.18);font-size:12px\">\n";
        $mail->Body .= "              This email was sent from the website contact form.\n";
        $mail->Body .= "            </div>\n";
        $mail->Body .= "          </div>\n";
        $mail->Body .= "        </div>\n";
        $mail->AltBody = "Name: {$name}\nEmail: {$email}\n\n{$message}\n\nSent from ASN Properties DHA Lahore website contact form.";
        $mail->send();
        echo '<script>window.location.href="thank-you.php";</script>';
        exit;
      } catch (Exception $e) {
        $errorMsg = 'Message could not be sent. Error: ' . $mail->ErrorInfo;
      }
    }
  }
}

$pageTitle = 'Contact | ASN Properties DHA Lahore'; include 'header.php';
?>

<?php if ($successMsg): ?>
  <div class="success-message"><?php echo $successMsg; ?></div>
<?php elseif ($errorMsg): ?>
  <div class="error-message"><?php echo $errorMsg; ?></div>
<?php endif; ?>

  <main class="container">
    <div class="section-header">
      <h1>Contact ASN Properties Lahore</h1>
      <p>Visit our DHA Phase 6 office or send a message</p>
    </div>

    <div class="grid contact-grid">
      <form id="contactForm" class="card form-card" method="post" action="" novalidate>
        <div class="field">
          <label for="name">Name</label>
          <input type="text" id="name" name="name" required placeholder="Your full name" value="<?= htmlspecialchars($_POST['name'] ?? '') ?>" />
          <small class="error" id="errName"></small>
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" required placeholder="you@example.com" value="<?= htmlspecialchars($_POST['email'] ?? '') ?>" />
          <small class="error" id="errEmail"></small>
        </div>
        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" required placeholder="How can we help?"><?= htmlspecialchars($_POST['message'] ?? '') ?></textarea>
          <small class="error" id="errMessage"></small>
        </div>
          <input type="hidden" id="recaptcha_token" name="recaptcha_token" value="" />
        <button type="submit" class="btn primary">Send Message</button>
        <p id="contactSuccess" class="success" role="status" aria-live="polite"></p>
      </form>

      <div class="card">
        <iframe title="Office Map" src="https://www.google.com/maps?q=DHA%20Phase%206%20Lahore&output=embed" width="100%" height="420" style="border:0;" allowfullscreen loading="lazy"></iframe>
      </div>
    </div>
  </main>

<?php include 'footer.php'; ?>

<!-- reCAPTCHA v3 client: loads the library and injects a token into the hidden input before submit -->
<script src="https://www.google.com/recaptcha/api.js?render=<?php echo $recaptcha_site_key; ?>"></script>
<script>
  (function(){
    var form = document.getElementById('contactForm');
    if (!form) return;
    form.addEventListener('submit', function(e){
      // If token is already present and we marked it handled, allow submit
      if (form.dataset.recaptchaHandled === '1' && document.getElementById('recaptcha_token').value) {
        return; // allow native submit
      }
      e.preventDefault();
      if (typeof grecaptcha === 'undefined') {
        // reCAPTCHA script failed to load
        // Submit anyway (server-side will reject if token missing)
        form.submit();
        return;
      }
      grecaptcha.ready(function(){
        grecaptcha.execute('<?php echo $recaptcha_site_key; ?>', {action: 'contact'}).then(function(token){
          var input = document.getElementById('recaptcha_token');
          if (input) input.value = token;
          form.dataset.recaptchaHandled = '1';
          form.submit();
        });
      });
    });
  })();
</script>



