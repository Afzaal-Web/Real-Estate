<?php $pageTitle = 'Listings | ASN Properties DHA Lahore'; include 'header.php'; ?>

  <main class="container">
    <div class="section-header">
      <h1>DHA Lahore Listings (Phases 1–13)</h1>
      <p>Filter by phase/block, type, and budget (PKR)</p>
    </div>

    <form id="filters" class="filters">
      <input type="text" id="filterLocation" placeholder="Phase (1–13) or Block (A–Z)" />
      <div role="group" aria-label="Property type" class="radio-group" id="filterTypeGroup">
        <label>
          <input type="radio" name="filterTypeRadio" value="" checked /> <span>Any Type</span>
        </label>
        <label>
          <input type="radio" name="filterTypeRadio" value="House" /> <span>House</span>
        </label>
        <label>
          <input type="radio" name="filterTypeRadio" value="Plot" /> <span>Plot</span>
        </label>
      </div>
      <select id="filterPrice">
        <option value="">Any Price</option>
        <option value="30000000">Up to PKR 3 Cr</option>
        <option value="50000000">Up to PKR 5 Cr</option>
        <option value="80000000">Up to PKR 8 Cr</option>
        <option value="150000000">Up to PKR 15 Cr</option>
      </select>
      <button type="button" class="btn" id="clearFilters">Clear</button>
    </form>

    <div class="grid cards" id="listingsGrid"></div>
  </main>

<?php include 'footer.php'; ?>



