<!DOCTYPE html>
<html lang="si">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GSIE | GS අධ්‍යාපන ආයතනය - ඩිජිටල් ඉගෙනුම් පද්ධතිය</title>
  <link rel="stylesheet" href="style.css">
  <link href="https://googleapis.com" rel="stylesheet">
</head>
<body>

  <!-- Quantum Background Effect -->
  <div class="quantum-bg">
    <div class="glow-orb orb-1"></div>
    <div class="glow-orb orb-2"></div>
  </div>

  <!-- Navigation Bar -->
  <header class="navbar">
    <div class="nav-container">
      <div class="brand-logo">
        <span class="logo-badge">GSIE</span>
        <div class="logo-text">
          <h1>GS අධ්‍යාපන ආයතනය</h1>
          <p>QUANTUM DIGITAL LEARNING PORTAL</p>
        </div>
      </div>
      <nav class="nav-links">
        <a href="#home">මුල් පිටුව</a>
        <a href="#modules">ඉගෙනුම් මොඩියුල</a>
        <a href="#about">ආයතනය ගැන</a>
        <a href="#contact" class="nav-cta">සම්බන්ධ වන්න</a>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section id="home" class="hero-section">
    <div class="hero-content">
      <span class="tech-tag">2027 නව විෂය නිර්දේශය • ඩිජිටල් අධ්‍යාපන වේදිකාව</span>
      <h2>අනාගත අධ්‍යාපනයේ <span>නව මානය</span> වෙත පිවිසෙන්න</h2>
      <p>6 ශ්‍රේණියේ සිට උසස් පෙළ දක්වා නවීන විෂය මොඩියුල, පසුගිය විභාග ප්‍රශ්න පත්‍ර සහ ඩිජිටල් ඉගෙනුම් සම්පත් එකම වහලක් යටින්.</p>
      <div class="hero-buttons">
        <a href="#modules" class="btn-primary">මොඩියුල බාගත කරන්න ❯</a>
        <a href="#about" class="btn-secondary">වැඩි විස්තර</a>
      </div>
    </div>
  </section>

  <!-- Interactive Flipbook Module Section -->
  <section id="modules" class="modules-section">
    <div class="section-header">
      <span class="sub-badge">GSIE DIGITAL LIBRARY</span>
      <h3>6 ශ්‍රේණිය – 2027 නව ඉගෙනුම් මොඩියුල</h3>
      <p>පහත ඩිජිටල් පොතේ පිටු පෙරළමින් ඔබට අවශ්‍ය විෂයට අදාළ වාර මොඩියුල PDF ලෙස බාගත කරගන්න.</p>
    </div>

    <div class="quantum-flipbook">
      <!-- Banner Image -->
      <div class="book-banner">
        <img src="banner.png" alt="GSIE - ශ්‍රී ලංකාවේ නවීනතම ඩිජිටල් අධ්‍යාපන වේදිකාව">
      </div>

      <!-- Book Top Bar -->
      <div class="book-topbar">
        <div class="status-dots">
          <span></span><span></span><span></span>
        </div>
        <span class="book-title-bar">GRADE 06 • CURRICULUM 2027</span>
        <span class="page-badge" id="gsieCount">පිටුව 01 / 12</span>
      </div>

      <!-- Dynamic Page Area -->
      <div class="book-stage" id="gsiePage">
        <!-- Content injected via script.js -->
      </div>

      <!-- Book Controls -->
      <div class="book-controls">
        <button class="q-btn" id="gsiePrev" onclick="gsieMove(-1)">❮ පෙර විෂය</button>
        <div class="progress-track">
          <div class="progress-fill" id="gsieProgress"></div>
        </div>
        <button class="q-btn" id="gsieNext" onclick="gsieMove(1)">ඊළඟ විෂය ❯</button>
      </div>
    </div>
  </section>

  <!-- Features / About Section -->
  <section id="about" class="features-section">
    <div class="features-grid">
      <div class="feature-card">
        <div class="f-icon">⚡</div>
        <h4>ක්ෂණික ප්‍රවේශය</h4>
        <p>ජාතික අධ්‍යාපන ආයතනයේ (NIE) නවතම ඉගෙනුම් මොඩියුල කිසිදු අපහසුවකින් තොරව සෘජුවම බාගත කරගත හැක.</p>
      </div>
      <div class="feature-card">
        <div class="f-icon">🧬</div>
        <h4>නවීන ඉගෙනුම් ක්‍රම</h4>
        <p>2027 නව අධ්‍යාපන ප්‍රතිසංස්කරණවලට අනුකූලව සැකසූ ක්‍රියාකාරකම් සහ විෂය කරුණු ඇතුළත් වේ.</p>
      </div>
      <div class="feature-card">
        <div class="f-icon">🌐</div>
        <h4>ඕනෑම උපාංගයකින්</h4>
        <p>ජංගම දුරකථන, ටැබ්ලට් හෝ පරිගණක හරහා ඕනෑම වේලාවක, ඕනෑම තැනක සිට පරිශීලනය කළ හැක.</p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer id="contact" class="footer">
    <div class="footer-content">
      <div class="footer-brand">
        <h2>GSIE</h2>
        <p>GS අධ්‍යාපන ආයතනය - දැනුමින් සන්නද්ධ අනාගත පරපුරක් උදෙසා.</p>
      </div>
      <div class="footer-bottom">
        <p>© 2027 GS අධ්‍යාපන ආයතනය (GSIE). සියලුම හිමිකම් ඇවිරිණි.</p>
      </div>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
