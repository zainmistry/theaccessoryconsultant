import { figure } from "./seo-images.mjs";
/** Crawlable homepage. The SPA replaces #root; this is what no-JS and the first HTML response contain. */
export const HOME_FAQ = [
 [
  "What is your minimum order quantity?",
  "MOQ starts from 50 units per design."
 ],
 [
  "How long does production take?",
  "Typical CAD-to-delivery is about 18 days. International shipping time to the US is separate and depends on the destination and shipping method."
 ],
 [
  "Do you sign NDAs?",
  "Yes. NDAs are offered for private label and OEM programs. Ask for one at the quote stage, before you share design files."
 ],
 [
  "Do I need CAD files to get started?",
  "No. You can send sketches, reference photos, or a written brief. Our team builds the CAD model and you approve it before sampling."
 ],
 [
  "Where is your factory?",
  "Our factory is in Mumbai, India. We manufacture for US brands, D2C labels, and wholesale buyers."
 ],
 [
  "How do I get a quote?",
  "Use the quote form at theaccessoryconsultant.com/get-quote, email info@theaccessoryconsultant.com, or call +91 99879 11330."
 ]
];

export function homeInnerHtml() {
  return `<div class="at-page">
      <header class="at-wrap at-bar">
        <a class="at-brand" href="/">The Accessory Consultant</a>
        <nav class="at-nav" aria-label="Primary">
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/process">Process</a>
          <a href="/jewelry">Jewelry</a>
          <a href="/stones">Stones</a>
          <a href="/blogs">Blogs</a>
          <a href="/case-studies">Case Studies</a>
          <a href="/contact">Contact</a>
          <a href="/get-quote">Get a quote</a>
        </nav>
      </header>
      <section class="at-hero at-wrap">
        <div class="at-hero-copy">
          <h1>Custom Jewelry Manufacturer for Brands That Scale</h1>
          <p class="lede">Custom jewelry manufacturer for US brands, D2C labels, and wholesalers. Factory in Mumbai. MOQ from 50 units per design, about 18-day CAD-to-delivery. NDAs offered for private label and OEM.</p>
          <p class="at-line">50 units. About 18 days. Under NDA.</p>
          <div class="at-actions">
            <a class="btn primary" href="#request-a-quote">Request a quote</a>
            <a class="btn secondary" href="/process">See the process</a>
          </div>
          <dl class="at-terms">
            <div>
              <dt>MOQ</dt>
              <dd><span class="numeral" data-count="50">50</span><span class="unit">units per design</span></dd>
            </div>
            <div>
              <dt>CAD-to-delivery</dt>
              <dd><span class="numeral" data-count="18" data-prefix="~">~18</span><span class="unit">days</span></dd>
            </div>
            <div>
              <dt>Confidentiality</dt>
              <dd><span class="numeral">NDA</span><span class="unit">private label and OEM</span></dd>
            </div>
          </dl>
        </div>
        <figure class="shot at-hero-photo">
          <img src="/assets/iStock-183380736_1759216721542-QZqdr2bG.jpg" alt="Jewelry artisans at work in Mumbai">
          <figcaption>Mumbai factory floor.</figcaption>
        </figure>
      </section>
      <section class="at-section at-wrap" aria-label="Manufacturing process">
        <h2>From your sketch to a sealed sample box.</h2>
        <p class="note">Consultation, CAD, a physical sample, production, then delivery. Factory CAD-to-delivery is about 18 days. Shipping time to the US is separate.</p>
        <div class="at-strip">
          <a class="step" href="/process/consultation">
            <figure class="shot"><img src="/assets/iStock-183380736_1759216721542-QZqdr2bG.jpg" alt="Jewelry artisans at work in Mumbai"></figure>
            <span class="step-no">01</span>
            <h3>Consultation</h3>
            <p>Share your designs, specs, and timeline.</p>
          </a>
          <a class="step" href="/process/design">
            <figure class="shot"><img src="/assets/iStock-500790351_1759216721544-B8vIJN56.jpg" alt="Custom jewelry design"></figure>
            <span class="step-no">02</span>
            <h3>CAD</h3>
            <p>Photorealistic 3D models before production.</p>
          </a>
          <a class="step" href="/process/sample">
            <figure class="shot"><img src="/assets/iStock-481256857_1759216721544-DcfjlN67.jpg" alt="Jewelry craftsmanship"></figure>
            <span class="step-no">03</span>
            <h3>Sample</h3>
            <p>Physical sample shipped for your approval.</p>
          </a>
          <a class="step" href="/process/production">
            <figure class="shot"><img src="/assets/iStock-462183237_1759216721543-BIzhtWCp.jpg" alt="Gold jewelry manufacturing"></figure>
            <span class="step-no">04</span>
            <h3>Production</h3>
            <p>Bulk manufacturing with multi-stage QC.</p>
          </a>
          <a class="step" href="/process">
            <figure class="shot"><img src="/assets/iStock-1224215137_1759216704876-n7np8irn.jpg" alt="Sterling silver jewelry manufacturing"></figure>
            <span class="step-no">05</span>
            <h3>Delivery</h3>
            <p>From your sketch to a sealed sample box, then the production run. Export paperwork is part of the quote.</p>
          </a>
        </div>
      </section>
      <section class="at-section at-wrap">
        <h2>Metals, finishes, and stones</h2>
        <p class="note">Finish is approved on the physical sample. Production is checked against that sample. Stone choice is specified in the RFQ. We do not publish plating thickness or micron claims.</p>
        <div class="at-matrix-wrap">
          <table class="at-matrix">
            <thead>
              <tr><th>Metal</th><th>Finish</th><th>Stones</th><th>What we make</th></tr>
            </thead>
            <tbody>
              <tr>
                <th><a href="/jewelry/solid-gold">Solid gold</a></th>
                <td>Sample-approved</td>
                <td>Natural, lab-grown, precious, semi-precious, artificial</td>
                <td>10K, 14K, and 18K precision-crafted pieces. The solid gold page also lists 14K, 18K, and 22K.</td>
              </tr>
              <tr>
                <th><a href="/jewelry/gold-filled">Gold filled</a></th>
                <td>Sample-approved</td>
                <td>Specified on the RFQ</td>
                <td>Durable, tarnish-resistant everyday luxury.</td>
              </tr>
              <tr>
                <th><a href="/jewelry/gold-vermeil">Gold vermeil</a></th>
                <td>Sample-approved</td>
                <td>Specified on the RFQ</td>
                <td>Thick gold plating on sterling silver.</td>
              </tr>
              <tr>
                <th><a href="/jewelry/gold-plated">Gold plated</a></th>
                <td>Sample-approved plated finish</td>
                <td>Specified on the RFQ</td>
                <td>Cost-effective style without compromise.</td>
              </tr>
              <tr>
                <th><a href="/jewelry/silver">Sterling silver</a></th>
                <td>Sample-approved</td>
                <td>Specified on the RFQ</td>
                <td>Hallmarked 925 sterling silver collections.</td>
              </tr>
              <tr>
                <th><a href="/jewelry/stainless-steel">Stainless steel</a></th>
                <td>Sample-approved</td>
                <td>Specified on the RFQ</td>
                <td>Modern, durable contemporary designs.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="note">Stone pages: <a href="/stones/natural-diamonds">Natural diamonds</a>, <a href="/stones/lab-grown-diamonds">lab-grown diamonds</a>, <a href="/stones/precious-stones">precious stones</a>, <a href="/stones/semi-precious-stones">semi-precious stones</a>, <a href="/stones/artificial-stones">artificial stones</a>.</p>
      </section>
      <section class="at-section at-wrap">
        <h2>Programs for brands that scale</h2>
        <p class="note">Brand type and the work are from published case studies. Units and lead time are the factory offer for a new program: MOQ from 50 units per design, about 18-day CAD-to-delivery. They are not a measured result from each program.</p>
        <div class="at-cases">
          <article class="case">
            <p class="type">Premium Bridal Brand (USA) · Enterprise</p>
            <h3><a href="/case-studies/1">Luxury Engagement Ring Collection Launch</a></h3>
            <p>Comprehensive development and manufacturing of a luxury engagement ring collection featuring natural diamonds and solid gold settings.</p>
            <p>Units: from 50 per design. Lead time: about 18 days, CAD-to-delivery.</p>
          </article>
          <article class="case">
            <p class="type">Modern Jewelry Startup · Startup</p>
            <h3><a href="/case-studies/2">E-commerce Startup Silver Collection</a></h3>
            <p>Launch of contemporary silver jewelry line for young professionals with sustainable sourcing focus.</p>
            <p>Units: from 50 per design. Lead time: about 18 days, CAD-to-delivery.</p>
          </article>
          <article class="case">
            <p class="type">International Retail Chain · Enterprise</p>
            <h3><a href="/case-studies/5">High-Volume Fashion Jewelry Production</a></h3>
            <p>Mass production of trendy fashion jewelry line for global retail distribution with strict quality controls.</p>
            <p>Units: from 50 per design. Lead time: about 18 days, CAD-to-delivery.</p>
          </article>
          <article class="case">
            <p class="type">Independent Jewelry Designer · Boutique</p>
            <h3><a href="/case-studies/4">Boutique Bridal Collection Development</a></h3>
            <p>Custom bridal jewelry collection featuring vintage-inspired designs with modern manufacturing techniques.</p>
            <p>Units: from 50 per design. Lead time: about 18 days, CAD-to-delivery.</p>
          </article>
        </div>
        <p class="note"><a href="/case-studies">All case studies</a>. Named shipping destinations already published on this site: USA, UK, UAE, Australia, Canada, and Germany. Full export documentation is quoted with the order.</p>
      </section>
      <section class="at-section at-wrap at-videos">
        <h2>Notes from brands we manufacture for</h2>
        <p class="note">Andrea Piecuch, Founder, Andrea Piecuch Jewelry, USA. Milie, Creative Director, Milie Fine Jewelry, UK. Neida, Brand Owner, Neida &amp; Co., Australia.</p>
        <div class="video-testimonials-grid">
          <figure>
            <video src="/testimonials/andrea-piecuch.mp4" controls playsinline preload="metadata"></video>
            <figcaption>Andrea Piecuch · Founder, Andrea Piecuch Jewelry · USA</figcaption>
          </figure>
          <figure>
            <video src="/testimonials/milie.mp4" controls playsinline preload="metadata"></video>
            <figcaption>Milie · Creative Director, Milie Fine Jewelry · UK</figcaption>
          </figure>
          <figure>
            <video src="/testimonials/neida.mp4" controls playsinline preload="metadata"></video>
            <figcaption>Neida · Brand Owner, Neida &amp; Co. · Australia</figcaption>
          </figure>
        </div>
      </section>
      <section class="at-quote" id="request-a-quote">
        <div class="at-wrap at-quote-grid">
          <div class="at-quote-copy">
            <h2>Request a quote</h2>
            <p>Tell us what you want to manufacture. No commitment. Response within 24 hours. Quality craftsmanship means multi-stage QC on every piece before it leaves our floor. Custom CAD design is full customization from concept to 3D render. Competitive pricing is direct manufacturer pricing, with no middlemen. Low MOQ starts from just 50 units per design.</p>
            <ul>
              <li>Response within 24 hours</li>
              <li>NDAs are available for private-label and OEM programs</li>
              <li>Sample before bulk production</li>
              <li>Free consultation · NDA available · MOQ from 50 units</li>
            </ul>
          </div>
          <form class="at-quote-form" id="home-quote-form" action="https://formspree.io/f/meajjjvw" method="POST">
            <h3>Get Your Free Quote</h3>
            <p class="form-note">No commitment. Response within 24 hours.</p>
            <label class="field"><span>Full name *</span><input name="name" type="text" required autocomplete="name" placeholder="Jane Smith"></label>
            <div class="fields-2">
              <label class="field"><span>Email *</span><input name="email" type="email" required autocomplete="email" placeholder="you@brand.com"></label>
              <label class="field"><span>Phone / WhatsApp *</span><input name="phone" type="tel" required autocomplete="tel" placeholder="+1 (555) 000-0000"></label>
            </div>
            <div class="fields-2">
              <label class="field"><span>Jewelry type *</span>
                <select name="jewelryTypes" required>
                  <option value="">Select type</option>
                  <option>Earrings</option>
                  <option>Necklace</option>
                  <option>Bracelet</option>
                  <option>Ring</option>
                  <option>Multiple types</option>
                  <option>Other</option>
                </select>
              </label>
              <label class="field"><span>Brand / company</span><input name="company" type="text" autocomplete="organization" placeholder="Your brand name"></label>
            </div>
            <label class="field"><span>Tell us about your project</span><textarea name="message" rows="3" placeholder="Quantity, materials, timeline, or any details..."></textarea></label>
            <input type="hidden" name="contactMethod" value="Email">
            <input type="hidden" name="_subject" value="New Quote Request — Landing Page">
            <button class="btn primary" type="submit">Get My Free Manufacturing Quote</button>
            <p class="form-note">Free consultation · NDA available · MOQ from 50 units</p>
          </form>
        </div>
      </section>
      <section class="at-section at-wrap">
        <h2>Duties and shipping to the US</h2>
        <div class="at-faq">
          <div>
            <h3>Who pays US import duty?</h3>
            <p>Import duty, brokerage, and other entry charges for a US shipment are the importer's responsibility. The amount depends on classification, customs value, and how the goods are entered. We do not quote a duty percentage. Name the destination and entry plan in the RFQ and we will keep factory timing separate from shipping.</p>
          </div>
          <div>
            <h3>Is shipping included in the 18 days?</h3>
            <p>About 18 days is factory CAD-to-delivery. International shipping time to the US (or other countries) is separate from factory CAD-to-delivery and is confirmed once destination and method are known.</p>
          </div>
          <div>
            <h3>Do you offer an NDA before CAD?</h3>
            <p>NDAs are offered for private label and OEM. Share the requirement at quote stage and we align on documentation before sensitive design files move.</p>
          </div>
        </div>
      </section>
      <section class="at-section at-wrap">
        <h2>Industry insights</h2>
        <ul>
          <li><a href="/blogs">How to Start a Jewelry Line</a></li>
          <li><a href="/blogs">Sustainable Jewelry Manufacturing</a></li>
          <li><a href="/blogs">CAD/CAM in Modern Manufacturing</a></li>
        </ul>
        <p>More than 200 articles on manufacturing, materials, and running a jewelry line.</p>
        <nav class="at-links" aria-label="Related">
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
          <a href="/get-quote">Get a quote</a>
          <a href="/jewelry">Jewelry</a>
          <a href="/stones">Stones</a>
          <a href="/process">Process</a>
          <a href="/custom-jewelry-manufacturer-usa">US brands</a>
        </nav>
      </section>
      <footer class="at-wrap at-end">
        <span>Factory in Mumbai, Maharashtra, India</span>
        <span><a href="tel:+919987911330">+91 99879 11330</a></span>
        <span><a href="mailto:info@theaccessoryconsultant.com">info@theaccessoryconsultant.com</a></span>
      </footer>
    </div>`;
}

export function homeSeoContentHtml() {
  return `<style>#seo-content{font-family:Manrope,system-ui,sans-serif;color:#2b2622;background:#f7f3ee;padding:56px 20px;border-top:1px solid rgba(0,0,0,.08)}#seo-content .seo-wrap{max-width:760px;margin:0 auto;line-height:1.7;font-size:16px}#seo-content h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(26px,4vw,34px);line-height:1.2;margin:40px 0 12px;color:#1c1916}#seo-content h2:first-child{margin-top:0}#seo-content h3{font-size:17px;font-weight:600;margin:22px 0 6px}#seo-content p,#seo-content li{margin:0 0 12px;overflow-wrap:anywhere}#seo-content ol{padding-left:22px}#seo-content a{color:#8a5a2b;text-decoration:underline}#seo-content .seo-figure{margin:28px 0 32px}#seo-content .seo-figure img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;border-radius:6px}</style>
<section id="seo-content" aria-label="Jewelry manufacturing for US brands"><div class="seo-wrap">
        <h2>Custom jewelry manufacturer and private label jewelry manufacturing for US brands</h2>
        <p>The Accessory Consultant is a jewelry manufacturer for US brands, D2C labels, and wholesale buyers. We take a design from first brief to finished, packed product: CAD modeling, a physical sample for your approval, production, and quality checks before shipment. Our factory is in Mumbai, where our team has handled programs from first-time startup capsules to larger retail runs. You keep your brand and your customer. We make the product.</p>
        <p>Most buyers come to us for one of three reasons: they need a <a href="/blogs/private-label-jewelry-manufacturer-for-us-brands">private label jewelry manufacturer</a> to produce their own designs, they want a <a href="/blogs/custom-jewelry-manufacturer-for-us-brands">custom jewelry manufacturer</a> to develop a new collection, or they need a factory that works at a lower minimum than most. See the full list on our <a href="/services">services page</a>.</p>
        <h2>Private label, OEM, and ODM jewelry manufacturing</h2>
        <p><strong>Private label:</strong> we manufacture your designs under your brand name. You approve the CAD and the sample, and the product ships ready for your label and packaging. This is also what many buyers call white label jewelry.</p>
        <p><strong>OEM:</strong> you supply the design, spec, or CAD, and we build to it exactly. Good for brands with an in-house designer and a clear technical brief.</p>
        <p><strong>ODM:</strong> you start from a direction rather than a finished design, and our team develops the product with you. Good for new lines and for brands that want to move faster. Read our <a href="/blogs/oem-odm-jewelry-manufacturer-for-us-brands">OEM and ODM guide</a> for how each model works.</p>
        <p>NDAs are offered for private label and OEM programs, so your designs stay confidential before they launch.</p>
        <h2>Low MOQ: start from 50 units per design</h2>
        <p>Large minimums are one of the biggest barriers for new jewelry brands. Our MOQ starts from 50 units per design. That lets a D2C startup test a small capsule, lets a wholesale buyer trial a new style, and lets an established brand add a design without tying up cash in stock it may not sell. If a design works, you reorder against the same approved sample. Our <a href="/blogs/low-moq-jewelry-manufacturer-for-us-startups">low MOQ jewelry manufacturer guide</a> explains how to plan a first order.</p>
        ${figure("jeweler-cad-tablet", false)}
        <h2>From CAD to delivery in about 18 days</h2>
        <p>Every program follows the same path, so you always know what comes next:</p>
        <ol>
          <li><strong>Consultation:</strong> share your designs, references, quantities, and timeline.</li>
          <li><strong>CAD:</strong> we build a 3D model and you review renders before any metal is used.</li>
          <li><strong>Sample:</strong> a physical piece for you to approve. It becomes the reference for production.</li>
          <li><strong>Production:</strong> pieces are made and checked against the approved sample.</li>
          <li><strong>Delivery:</strong> finished goods are packed and shipped to your destination.</li>
        </ol>
        <p>Typical CAD-to-delivery is about 18 days. International shipping time to the US is separate and is confirmed once the destination and method are known. New to this? Our <a href="/blogs/jewelry-product-development">jewelry product development guide</a> covers each stage in detail, and the <a href="/process">process page</a> shows how we run it.</p>
        ${figure("cast-jewelry-tree", false)}
        <h2>Materials we manufacture in</h2>
        <p>We work in <a href="/jewelry/silver">sterling silver</a>, <a href="/jewelry/gold-vermeil">gold vermeil</a>, <a href="/jewelry/gold-filled">gold filled</a>, <a href="/jewelry/solid-gold">solid gold</a>, <a href="/jewelry/gold-plated">gold plated</a>, and <a href="/jewelry/stainless-steel">stainless steel</a>, with natural diamonds, lab-grown diamonds, precious, semi-precious, and artificial stone options. Finish is approved on the physical sample. For a closer look at popular D2C materials, read our guides to <a href="/blogs/gold-vermeil-manufacturer-for-us-brands">gold vermeil manufacturing</a> and <a href="/blogs/gold-filled-manufacturer-for-us-d2c-brands">gold filled manufacturing</a>.</p>
        <h2>Cities we serve</h2>
        <p>We manufacture for US brands from our Mumbai factory and ship to the city on the brief. We do not have a US office. These pages describe how buyers in each market usually work with us:</p>
        <ul>
          <li><a href="/custom-jewelry-manufacturer/new-york">New York</a></li>
          <li><a href="/custom-jewelry-manufacturer/los-angeles">Los Angeles</a></li>
          <li><a href="/custom-jewelry-manufacturer/miami">Miami</a></li>
          <li><a href="/custom-jewelry-manufacturer/chicago">Chicago</a></li>
          <li><a href="/custom-jewelry-manufacturer/dallas">Dallas</a></li>
          <li><a href="/custom-jewelry-manufacturer/houston">Houston</a></li>
          <li><a href="/custom-jewelry-manufacturer/san-francisco">San Francisco</a></li>
          <li><a href="/custom-jewelry-manufacturer/atlanta">Atlanta</a></li>
          <li><a href="/custom-jewelry-manufacturer/seattle">Seattle</a></li>
          <li><a href="/custom-jewelry-manufacturer/las-vegas">Las Vegas</a></li>
          <li><a href="/custom-jewelry-manufacturer/boston">Boston</a></li>
          <li><a href="/custom-jewelry-manufacturer/philadelphia">Philadelphia</a></li>
          <li><a href="/custom-jewelry-manufacturer/washington-dc">Washington DC</a></li>
          <li><a href="/custom-jewelry-manufacturer/phoenix">Phoenix</a></li>
          <li><a href="/custom-jewelry-manufacturer/san-diego">San Diego</a></li>
          <li><a href="/custom-jewelry-manufacturer/denver">Denver</a></li>
          <li><a href="/custom-jewelry-manufacturer/austin">Austin</a></li>
          <li><a href="/custom-jewelry-manufacturer/nashville">Nashville</a></li>
          <li><a href="/custom-jewelry-manufacturer/charlotte">Charlotte</a></li>
          <li><a href="/custom-jewelry-manufacturer/orlando">Orlando</a></li>
          <li><a href="/custom-jewelry-manufacturer/minneapolis">Minneapolis</a></li>
          <li><a href="/custom-jewelry-manufacturer/detroit">Detroit</a></li>
          <li><a href="/custom-jewelry-manufacturer/portland">Portland</a></li>
          <li><a href="/custom-jewelry-manufacturer/san-antonio">San Antonio</a></li>
          <li><a href="/custom-jewelry-manufacturer/salt-lake-city">Salt Lake City</a></li>
          <li><a href="/custom-jewelry-manufacturer/honolulu">Honolulu</a></li>
          <li><a href="/custom-jewelry-manufacturer/new-jersey">New Jersey</a></li>
          <li><a href="/custom-jewelry-manufacturer/providence">Providence</a></li>
          <li><a href="/custom-jewelry-manufacturer/fort-worth">Fort Worth</a></li>
          <li><a href="/custom-jewelry-manufacturer/el-paso">El Paso</a></li>
          <li><a href="/custom-jewelry-manufacturer/mcallen">McAllen</a></li>
          <li><a href="/custom-jewelry-manufacturer/texas">Texas</a></li>
        </ul>
        <p>Every city sits on the <a href="/custom-jewelry-manufacturer-usa">custom jewelry manufacturer for US brands</a> hub. New York buyers can start with the <a href="/custom-jewelry-manufacturer/new-york">jewelry manufacturer New York</a> page, and startups can read the <a href="/blogs/low-moq-jewelry-manufacturer-for-us-startups">low MOQ jewelry manufacturer</a> guide.</p>
        <h3>Jewelry manufacturer by product type</h3>
        <p>As a custom jewelry manufacturer, we publish guides for <a href="/custom-ring-manufacturer">custom rings</a>, <a href="/wholesale-wedding-band-manufacturer">wholesale wedding bands</a>, <a href="/custom-earring-manufacturer">earrings</a>, <a href="/custom-bracelet-manufacturer">bracelets</a>, <a href="/demi-fine-jewelry-manufacturer">demi-fine jewelry</a>, <a href="/custom-pendant-manufacturer">custom pendants</a>, <a href="/contract-jewelry-manufacturing">contract jewelry manufacturing</a>, <a href="/jewelry-manufacturing-partner">jewelry manufacturing partner</a>, <a href="/chain-necklace-manufacturer">chains and necklaces</a>, <a href="/bridal-jewelry-manufacturer">bridal jewelry</a>, <a href="/lab-grown-diamond-jewelry-manufacturer">lab-grown diamond jewelry</a>, <a href="/brass-fashion-jewelry-manufacturer">fashion jewelry</a> and <a href="/sterling-silver-jewelry-manufacturer">sterling silver jewelry</a>.</p>
        <h2>Programs we have delivered</h2>
        <p>Our case studies show the range of work: a <a href="/case-studies/1">luxury engagement ring collection</a> for a US bridal brand, a <a href="/case-studies/2">sterling silver line for an e-commerce startup</a>, <a href="/case-studies/3">a men's jewelry range</a> for a fashion brand, a <a href="/case-studies/4">boutique bridal collection</a> for an independent designer, and <a href="/case-studies/5">high-volume fashion jewelry</a> for a retail chain. Browse <a href="/case-studies">all case studies</a>.</p>
        <h2>Jewelry manufacturing FAQ</h2>
        <h3>What is your minimum order quantity?</h3>
        <p>MOQ starts from 50 units per design.</p>
        <h3>How long does production take?</h3>
        <p>Typical CAD-to-delivery is about 18 days. International shipping time to the US is separate and depends on the destination and shipping method.</p>
        <h3>Do you sign NDAs?</h3>
        <p>Yes. NDAs are offered for private label and OEM programs. Ask for one at the quote stage, before you share design files.</p>
        <h3>Do I need CAD files to get started?</h3>
        <p>No. You can send sketches, reference photos, or a written brief. Our team builds the CAD model and you approve it before sampling.</p>
        <h3>Where is your factory?</h3>
        <p>Our factory is in Mumbai, India. We manufacture for US brands, D2C labels, and wholesale buyers.</p>
        <h3>How do I get a quote?</h3>
        <p>Use the <a href="/get-quote">quote form</a>, email <a href="mailto:info@theaccessoryconsultant.com">info@theaccessoryconsultant.com</a>, or call <a href="tel:+919987911330">+91 99879 11330</a>. Our <a href="/blogs/how-to-get-a-jewelry-manufacturing-quote-rfq-guide-us">RFQ guide</a> lists what to include.</p>
      </div></section>`;
}
