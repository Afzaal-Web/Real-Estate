<?php $pageTitle = 'Property Details | DHA Lahore (Phases 1–13) | ASN Properties DHA Lahore'; include 'header.php'; ?>

  <main class="container">
    <div class="breadcrumbs"><a href="listings.php">Listings</a> <span>/</span> <span id="crumbTitle">Property</span></div>
    <div id="propertyDetails" class="property-details">
      <div class="gallery">
        <div class="gallery-main">
          <img id="galleryMain" alt="Property" src="" />
        </div>
        <div class="gallery-thumbs" id="galleryThumbs"></div>
      </div>
      <aside class="details">
      <div style="margin-top:12px">
          <a class="btn primary" href="tel:0322-4488848"><i class="fa-solid fa-phone"></i> Contact Agent</a>
        </div>
        <h1 id="propTitle">Property Title</h1>
        <div class="price" id="propPrice">$0</div>
        <div class="location"><i class="fa-solid fa-location-dot"></i> <span id="propLocation">Location</span></div>
        <ul class="features">
          <li><i class="fa-solid fa-bed"></i> <span id="propBeds">0</span> Beds</li>
          <li><i class="fa-solid fa-bath"></i> <span id="propBaths">0</span> Baths</li>
          <li><i class="fa-solid fa-vector-square"></i> <span id="propArea">0 sqft</span></li>
        </ul>
        <p id="propDesc">Spacious and modern property description.</p>

        <div class="map">
          <iframe title="Map" src="https://www.google.com/maps?q=DHA%20Phase%206%20Lahore&output=embed" width="100%" height="260" style="border:0;" allowfullscreen loading="lazy"></iframe>
        </div>
        
      </aside>
    </div>
  </main>

<?php include 'footer.php'; ?>



