<?php $pageTitle = 'ASN Properties DHA Lahore | DHA Phase 6 Real Estate'; include 'header.php'; ?>

  <main>
    <section class="hero" style="--bg:url('https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1600&q=70');">
      <div class="overlay"></div>
      <div class="container hero-content">
        <h1>Find Your Home in DHA Lahore (Phases 1–13)</h1>
        <p>Premium houses and plots across all phases and prime blocks.</p>
        <form id="homeSearchForm" class="filters" action="listings.php">
          <input type="text" name="q" placeholder="Phase (1–13) or Block (A–Z)" aria-label="Search by location" />
          <div role="group" aria-label="Property type" class="radio-group">
            <label>
              <input type="radio" name="type" value="" checked /> <span>Any Type</span>
            </label>
            <label>
              <input type="radio" name="type" value="House" /> <span>House</span>
            </label>
            <label>
              <input type="radio" name="type" value="Plot" /> <span>Plot</span>
            </label>
          </div>
          <select name="price" aria-label="Max price">
            <option value="">Any Price</option>
            <option value="30000000">Up to PKR 3 Cr</option>
            <option value="50000000">Up to PKR 5 Cr</option>
            <option value="80000000">Up to PKR 8 Cr</option>
            <option value="150000000">Up to PKR 15 Cr</option>
          </select>
          <button type="submit" class="btn"><i class="fa-solid fa-magnifying-glass"></i> Search</button>
        </form>
      </div>
    </section>

    <section class="section container" id="featured">
      <div class="section-header">
        <h2>Featured Properties in DHA Lahore</h2>
        <p>Handpicked houses and plots across phases 1–13</p>
      </div>
      <div class="grid cards" id="featuredGrid"></div>
      <div class="center mt-24">
        <a class="btn" href="listings.php">View All Listings</a>
      </div>
    </section>

    <section class="cta-banner" style="--bg:url('https://images.unsplash.com/photo-1600585154154-22b74e2a5c8e?auto=format&fit=crop&w=1600&q=70');">
      <div class="overlay"></div>
      <div class="container cta-content">
        <h3>Buy, Sell, or Invest in DHA Lahore</h3>
        <p>Specialists covering Phases 1–13 to guide you to the right deal.</p>
        <a href="contact.php" class="btn light">Get in Touch</a>
      </div>
    </section>
  </main>

<?php include 'footer.php'; ?>



