<?php
  if (!isset($pageTitle)) { $pageTitle = 'ASN Properties DHA Lahore'; }
  $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
  $active = function(string $needle) use ($path): string {
    return strpos($path, $needle) !== false ? ' class="active"' : '';
  };
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title><?= htmlspecialchars($pageTitle) ?></title>
  <link rel="icon" href="logo.png" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Lexend+Deca:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />
  <link rel="stylesheet" href="css/style.css" />

</head>
<body>
  <header class="site-header">
    <div class="container nav-container">
      <a class="logo" href="index.php"><img src="logo.svg" alt="ASN Properties"></a>
      <nav class="nav" id="mainNav">
        <a href="index.php"<?= $active('index.php') ?>>Home</a>
        <a href="listings.php"<?= $active('listings.php') ?>>Listings</a>
        <a href="about.php"<?= $active('about.php') ?>>About</a>
        <a href="contact.php"<?= $active('contact.php') ?>>Contact</a>
      </nav>
      <button class="hamburger" id="hamburger" aria-label="Open Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>


