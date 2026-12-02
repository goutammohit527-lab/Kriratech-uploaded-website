/*
 * Krira Tech website assistant
 * Local, rule-based search only. No AI model, API key, external request, or chat logging.
 * Knowledge is read from the website's own sections and its existing `products` data object.
 */
(() => {
  'use strict';

  const PHONE = '+91 89563 61121';
  const EMAIL = 'kriratech@gmail.com';
  const ADDRESS = 'Meher Darbar House, Jai Durga Society 3, Manish Nagar, Nagpur - 440015';
  const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ADDRESS);
  const $ = (selector, root = document) => root.querySelector(selector);
  const clean = value => (value || '').replace(/\s+/g, ' ').trim();
  const words = value => clean(value).toLowerCase().replace(/[^a-z0-9+.-]+/g, ' ').split(/\s+/).filter(Boolean);

  const aliases = {
    company: ['company','krira','kriratech','krira tech','about','who are you','what do you do','business','organization'],
    services: ['service','services','expertise','what work','what can you do','solutions','offerings'],
    products: ['product','products','device','devices','hardware','machine','equipment','catalogue','catalog'],
    projects: ['project','projects','deployment','deployments','client project','case study','portfolio','where installed','where deployed'],
    location: ['location','address','office','where are you','where located','directions','map','reach you','based'],
    contact: ['contact','phone','mobile','call','email','mail','whatsapp','quotation','quote','enquiry','inquiry'],
    career: ['career','careers','job','jobs','hiring','vacancy','vacancies','internship','apply','opening','openings','technician'],
    pricing: ['price','pricing','cost','rate','quotation','how much','charges','budget'],
    clients: ['client','clients','customer','customers','partner','partners','trusted'],
    experience: ['experience','years','cto','team','technical team']
  };

  const productAliases = {
    'Air Sterilizer Machine': ['air sterilizer','air purifier','sterilizer machine','airox','air purification'],
    'Outdoor Air Sterilizer & AQI IoT System Integration': ['outdoor sterilizer','outdoor air','outdoor aqi','smart city air'],
    'AQI Monitoring Device': ['aqi','air quality monitor','air quality index','pm2.5','pm10','co2 monitor'],
    'VOC Tracker': ['voc','volatile organic compound','chemical tracker'],
    'Biomass Plant Production Monitoring': ['biomass','biogas','pellet monitoring'],
    'Machine Monitoring': ['machine monitoring','motor monitoring','conveyor monitoring','hopper monitoring','predictive maintenance'],
    'Air Sterilizer Controller': ['sterilizer controller','air purifier controller','uv controller'],
    'Smart Battery System': ['battery','bms','lithium battery','li-ion','e-rickshaw battery','inverter battery'],
    'Entry Exit Counter': ['entry exit','people counter','occupancy counter','visitor counter']
  };

  const brochureKnowledge = [{"label": "Brochure: Air Quality Index Monitor.pdf", "text": "KRIRA TECH Air Quality Monitoring System INDOOR CLEAN AIR SOLUTIONS Air Quality The Indoor Air Quality Index (AQI) monitoring device works seamlessly with an Air Sterilizer Machine to create a healthier environment. The AQI device continuously measures the levels of pollutants, providing real-time feedback. When paired with the sterilizer, it significantly reduces harmful particles, illustrating a clear improvement in air quality. Together, they transform the air from contaminated to clean, promoting well-being and comfort indoors. How It Works The AQI monitoring device continuously measures air quality levels, providing real-time data on pollutants. When paired with an air sterilizer machine, it enhances indoor air quality significantly, ensuring a safer and healthier environment by actively reducing harmful substances while offering feedback on air quality improvements. Before and After Prior to using the AQI monitoring device alongside the air sterilizer, indoor air quality can be compromised, often displaying high levels of pollutants such as particulate matter (PM2.5), volatile organic compounds (VOCs), and allergens. This can lead to health issues such as respiratory problems and allergies. After implementing these devices, users typically observe a marked decrease in AQI levels. The monitoring device provides real-time updates, indicating improvements in air quality metrics. With the air sterilizer actively purifying the air, harmful contaminants are significantly reduced, resulting in clearer, healthier air. Users report feeling more energized and less affected by allergens, showcasing the effectiveness of this powerful combination in maintaining a clean indoor environment. Air Quality Monitoring and improvement overview PERFORMANCE METRICS Comparison of air quality before and after High pollutants BEFORE Allergens present Poor visibility Reduced particles AFTER No allergens Enhanced clarity Lower AQI IMPROVEMENT Fresh air Safe environment Advanced filtration CLEAN Continuous monitoring Automatic adjustments TECHNICAL OVERVIEW Our AQI monitoring device works seamlessly with an Air Sterilizer Machine, ensuring optimal air quality through real-time monitoring and purification. The synergy between these devices significantly reduces pollutants and enhances breathable air for healthier indoor environments. PERFORMANCE METRICS TESTED IN LABS Comparison of air quality before and after VISUAL REPRESENTATION This section illustrates the significant air quality improvement achieved through the combined use of the AQI monitoring device and the Air Sterilizer Machine, demonstrating their effectiveness in creating a healthier indoor environment. AQI Monitoring Overview Understanding air quality improvement Initial Assessment Device Installation Data Collection Review Results Establish baseline Install AQI monitors Monitor AQI levels Analyze data to AQI levels before and sterilizers in and air quality assess device key locations. improvements post- effectiveness of implementation. installation. both devices. AIR QUALITY IMPACT By using the AQI monitoring device alongside the air sterilizer, significant improvements in air quality were observed. The AQI levels dropped from unhealthy to safe, showcasing the effectiveness of combined technology in creating a healthier indoor environment. How AQI Monitoring Enhances Air Quality Manish nagar, Nagpur KRIRA TECH 440015", "href": "#products"}, {"label": "Brochure: Industrial Air Sterilization system.pdf", "text": "KRIRA TECH AIR STERILIZATION SYSTEMS FOR PLANTS 8956361121 kriratech@gmail.com KRIRA TECH ENHANCING AIR QUALITY IN PLANT CONTROL PANELS FOR BETTER HEALTH MONITORING STERILIZATION EFFICIENCY Real-time AQI data helps Advanced systems Systems integrated for ensure compliance and effectively reduce maximum safety standards for airborne pollutants, performance and operations. enhancing air quality minimal disruption to in the workplace. operations. BENEFITS Improved health, safety, and compliance for all personnel on-site. 8956361121 kriratech@gmail.com Why Choose Air Sterilizer System? KRIRA TECH 1.Industrial Areas Air Pollution Control: Industrial environments often contain airborne pollutants, dust, smoke, and harmful chemicals. ASM advanced filtration, including HEPA- 14 and activated carbon, captures these particles, creating a healthier workspace. Safety Compliance: Meets high standards for air quality, helping industries comply with health and safety regulations. Durability and Efficiency: Built to handle continuous use in demanding conditions, ASM is efficient and long-lasting, ideal for industrial applications. 2.Hospitals and Healthcare Facilities Elimination of Pathogens: Hospitals require sterile environments, and AiROX’s UV-C light and HEPA-14 filter eliminate bacteria, viruses, and other pathogens, reducing infection risk. Allergen and Pollutant Reduction: Reduces airborne allergens, smoke, and chemical odors to create a comfortable, safe environment for patients and staff. Quiet Operation: Operates quietly, suitable for sensitive areas like patient rooms and examination rooms. 3. Offices Enhanced Productivity: Clean air reduces symptoms like headaches and fatigue, improving employee well-being and productivity. Odor and VOC Control: Activated carbon filters absorb VOCs and odors, keeping the office environment fresh and professional. Smart Technology: The air quality sensor automatically adjusts settings based on air quality, providing continuous filtration with minimal maintenance. 4. Hotels and Hospitality Guest Comfort and Satisfaction: Provides fresh, odor-free air, which is crucial for guest satisfaction, especially for those with allergies or sensitivities. Odor and Allergen Elimination: Removes odors from cooking, smoke, or cleaning chemicals, ensuring rooms remain fresh and inviting. Aesthetic Design: AiROX’s compact and sleek design blends into hotel decor seamlessly while delivering powerful purification. 8956361121 kriratech@gmail.com KRIRA TECH Effective Air Sterilisation Solutions Benefits of Air Sterilisation Our air sterilisation machines provide a reliable solution for maintaining cleanliness and safety, ensuring sensitive equipment operates efficiently while significantly reducing the risk of airborne contaminants and pathogens in controlled environments. Maintenance & Downtime Extend equipment life and minimize manual cleaning requirements. 8956361121 kriratech@gmail.com KRIRA TECH Advanced Air Sterilization System Technical Solutions for Safety Our innovative air sterilization system enhances safety and efficiency in electrical control panels, ensuring a cleaner operational environment by eliminating harmful airborne contaminants effectively and reliably. Prevent contamination and dust accumulation on Control panels, PLCs, sensors, and instruments. 8956361121 kriratech@gmail.com KRIRA TECH Graph shows the air quality index (AQI) before and after using the air purifier across different premises. The \"Before Purification\" values (in red) represent AQI levels prior to using the purifier, while the \"After Purification\" values (in sky blue) show the improved AQI levels after purification. This visualization highlights the purifier's effectiveness in significantly reducing pollutants across industrial areas, hospitals, offices, and hotels. 8956361121 kriratech@gmail.com KRIRA TECH Corrosion Control Control Rooms & Process Control Environments ASM understands the need to provide gas-phase and particulate filtration systems for process control environments. Employing such systems can: Eliminate process shutdown due to control equipment failures Maintain high process efficiency Extend circuit board life and reduce replacement cost Control rooms are utilized by large-scale industrial plants to monitor and control plant operations. Examples of such plants are geothermal power plants, petrochemical refineries, and pulp and paper plants. The control room and network of control equipment are essential to plant operation and enable the plant to maintain the highest efficiency possible. If the control room malfunctions, it can cost a plant tens of thousands of dollars per hour . Corrosive gases in industrial environments (ammonia, chlorine, hydrogen sulfide, mercaptans, nitrogen oxides, sulfur oxides) can cause corrosion of control equipment circuitry, as shown in the circuit board picture on the right. Corrosion products form random circuit paths and nonconductive layers, which result in false signals and loss of process control. The only way to meet this requirement in many industrial environments is to protect the control room with gas-phase and particulate filtration. 8956361121 kriratech@gmail.com Key Features: KRIRA TECH 1. Pre-Filter: Captures large particles like dust, pet hair, and pollen, protecting and prolonging the life of other filters. Feature: Washable and reusable for cost-effective maintenance. 2. Electrostatic Precipitator: Uses an electrostatic charge to capture smaller particles, reducing airborne contaminants without clogging. Feature: Effectively traps fine dust, smoke, and allergens. 3. HEPA-14 Filter: Hospital-grade HEPA filter captures 99.995% of particles as small as 0.3 microns, including viruses and bacteria. Feature: Provides high-efficiency filtration for maximum purification. 4. Activated Carbon Filter: Absorbs odors, smoke, and harmful chemicals like VOCs, refreshing and deodorizing the air. Feature: Ideal for eliminating unwanted smells and improving indoor air quality. 5. Ionizer: Releases negative ions that bond with airborne particles, causing them to fall out of the breathable air. Feature: Improves air quality by reducing allergens, dust, and fine particles. 6. UV-C Light Sterilization: UV-C light kills airborne bacteria, viruses, and mold spores for safer, cleaner air. Feature: Chemical-free sterilization, effectively reducing pathogens. 7. Smart Air Quality Sensor: Continuously monitors air quality and adjusts fan speed automatically for optimal filtration. Feature: Provides real-time air quality feedback with LED indicators for convenience and control. 8. Low Noise Operation: Engineered to operate quietly, with noise levels below 30 dB. Feature: Perfect for bedrooms, offices, and other quiet environments. 9. Energy-Efficient Design: Consumes minimal power while delivering high air-purification performance. Feature: Eco-friendly, designed for continuous use without high energy costs. 8956361121 kriratech@gmail.com KRIRA TECH 6-IN-1 FILTRATION SYSTEM Ionizer Negative ions can UV Tube neutralize and remove UV lights sterilized the bacteria Odors in AIR ESP Remove over 99% of particulates, even in large volumes 8956361121 kriratech@gmail.com KRIRA TECH System Configuration Options for Power Plant Recommended Installation Area Configuration Type HEPA + UV-C + Carbon Integrated with Main Control Room Filter + Pre-Filter + HVAC return ducts Semiconductor Filter Wall- or ceiling- Electrical Panel HEPA + UV-C + Pre-filter mounted Room + Ionizer + Carbon Filter standalone unit HEPA + UV-C + Pre - In-duct sterilization Server/PLC Room Filter + Carbon Filter module Pre-Filter + HEPA + UV-C Air Handling Unit module inside AHU coil In-line installation (AHU) Room section 8956361121 kriratech@gmail.com KRIRA TECH Meher darbar House, Jai Durga Society 3, Manish nagar - 440015 8956361121, 9834495482 kriratech@gmail.com", "href": "#products"}, {"label": "Brochure: Krira Tech Air Sterilization a Healthier Life.pdf", "text": "KRIRA TECH AIR STERILIZATION SYSTEM FOR A HEALTHIER LIFE BREATHE EASY WITH ADVANCED AIR STERILIZATION TECHNOLOGY ELIMINATE ODOR ELIMINATION BACTERIAS, DUST & SMOKE EASY KEEP AIR CLEAN MAINTENANCE WE CARE ABOUT YOUR HEALTH 8956361121 kriratech@gmail.com Product Overview: AiROX - Breathe the Difference AiROX is your trusted partner in creating a healthier, cleaner environment. Designed with cutting-edge air purification technology, AiROX filters and sterilizes indoor air with the highest efficiency, ensuring that you and your loved ones breathe only the purest air. Equipped with a multi-stage purification system that includes a Pre-Filter, Electrostatic Precipitator, HEPA-14 Filter, Activated Carbon Filter, Ionizer, and UV-C Lights, AiROX targets and eliminates 99.99% of airborne pollutants, allergens, bacteria, and viruses. Whether it’s at home, in the office, or in any shared space, AiROX delivers exceptional air quality by removing harmful particles, neutralizing odors, and eradicating airborne pathogens. Designed for convenience and longevity, AiROX’s filters are highly durable and easy to maintain, making it a cost-effective solution for long-term use. With AiROX, every breath is a step toward a healthier life. YOUR HEALTH, OUR PRIORITY ! AIROX: KEEPS AWAY FROM Bacteria, Germs, Fungal, viral Keeps indoor air clean Eliminate smoke, kitchen fumes Wide Coverage Keep lungs problem away 8956361121 kriratech@gmail.com KEY BENEFITS 1. Comprehensive Filtration: 2. Enhanced Health & Wellness: Six-stage filtration system effectively Reduces respiratory issues, allergies, and removes dust, allergens, bacteria, viruses, illness by targeting harmful particles, and harmful chemicals, ensuring 99.99% providing cleaner, safer air for improved pollutant-free air. well-being. 3. Odor Elimination: 4. Eco-Friendly & Cost-Efficient: The activated carbon filter absorbs Washable pre-filters, energy-efficient and neutralizes odors, smoke, and operation, and durable components volatile organic compounds (VOCs) offer long-term savings and for a fresher indoor environment. environmental sustainability. 5. Easy Maintenance: 6. Quiet Operation: Designed with user-friendly filter Minimal noise levels ensure a access and durable, reusable hospitals, hotels, industrial indoor filters, making upkeep simple and zone, peaceful environment, cost-effective. perfect for homes, offices, bedrooms. 7. Safe UV-C Sterilization: 8. Improved Airflow & Coverage: UV lights safely kill bacteria and Engineered to cover larger spaces effectively, viruses without harmful chemicals, delivering purified air to every corner of the reducing the risk of airborne illnesses. room for comprehensive protection. 9. Compact & Sleek Design: 10. Positive Ionization: The ionizer Fits seamlessly into any environment enhances air quality by bonding with with a modern, compact design that airborne particles, which settle out of the complements home and office air, creating a cleaner atmosphere. aesthetics. 8956361121 kriratech@gmail.com Key Features: 1. Pre-Filter: Captures large particles like dust, pet hair, and pollen, protecting and prolonging the life of other filters. Feature: Washable and reusable for cost-effective maintenance. 2. Electrostatic Precipitator: Uses an electrostatic charge to capture smaller particles, reducing airborne contaminants without clogging. Feature: Effectively traps fine dust, smoke, and allergens. 3. HEPA-14 Filter: Hospital-grade HEPA filter captures 99.995% of particles as small as 0.3 microns, including viruses and bacteria. Feature: Provides high-efficiency filtration for maximum purification. 4. Activated Carbon Filter: Absorbs odors, smoke, and harmful chemicals like VOCs, refreshing and deodorizing the air. Feature: Ideal for eliminating unwanted smells and improving indoor air quality. 5. Ionizer: Releases negative ions that bond with airborne particles, causing them to fall out of the breathable air. Feature: Improves air quality by reducing allergens, dust, and fine particles. 6. UV-C Light Sterilization: UV-C light kills airborne bacteria, viruses, and mold spores for safer, cleaner air. Feature: Chemical-free sterilization, effectively reducing pathogens. 7. Smart Air Quality Sensor: Continuously monitors air quality and adjusts fan speed automatically for optimal filtration. Feature: Provides real-time air quality feedback with LED indicators for convenience and control. 8. Low Noise Operation: Engineered to operate quietly, with noise levels below 30 dB. Feature: Perfect for bedrooms, offices, and other quiet environments. 9. Energy-Efficient Design: Consumes minimal power while delivering high air-purification performance. Feature: Eco-friendly, designed for continuous use without high energy costs. 8956361121 kriratech@gmail.com 6-IN-1 FILTRATION SYSTEM Ionizer Negative ions can UV Tube neutralize and remove UV lightssterilizedthebacteria Odors in AIR ESP Remove over 99% ofparticulates, even in large volumes 8956361121 kriratech@gmail.com Specifications Table: Specification Details Model KTP-100 Dimensions 650x650x335mm Weight 24Kg Approx. Coverage Area 800-1000sqft Noise Level < 70 dB Power Consumption 200Watts Filter Lifespan HEPA-14: 12 months Carbon Filter: 12 months Pre-Filter: Washable, reusable Warranty 2 Years Pre Filter, HEPA Filter, Types Of Filter Activated Carbon Filter, ESP, UV lights, Ionizer 8956361121 kriratech@gmail.com Why Choose Our Air Sterilizer? : 1.Industrial Areas Air Pollution Control: Industrial environments often contain airborne pollutants, dust, smoke, and harmful chemicals. AiROX’s advanced filtration, including HEPA-14 and activated carbon, captures these particles, creating a healthier workspace. Safety Compliance: Meets high standards for air quality, helping industries comply with health and safety regulations. Durability and Efficiency: Built to handle continuous use in demanding conditions, AiROX is efficient and long-lasting, ideal for industrial applications. 2.Hospitals and Healthcare Facilities Elimination of Pathogens: Hospitals require sterile environments, and AiROX’s UV-C light and HEPA-14 filter eliminate bacteria, viruses, and other pathogens, reducing infection risk. Allergen and Pollutant Reduction: Reduces airborne allergens, smoke, and chemical odors to create a comfortable, safe environment for patients and staff. Quiet Operation: Operates quietly, suitable for sensitive areas like patient rooms and examination rooms. 3. Offices Enhanced Productivity: Clean air reduces symptoms like headaches and fatigue, improving employee well-being and productivity. Odor and VOC Control: Activated carbon filters absorb VOCs and odors, keeping the office environment fresh and professional. Smart Technology: The air quality sensor automatically adjusts settings based on air quality, providing continuous filtration with minimal maintenance. 4. Hotels and Hospitality Guest Comfort and Satisfaction: Provides fresh, odor-free air, which is crucial for guest satisfaction, especially for those with allergies or sensitivities. Odor and Allergen Elimination: Removes odors from cooking, smoke, or cleaning chemicals, ensuring rooms remain fresh and inviting. Aesthetic Design: AiROX’s compact and sleek design blends into hotel decor seamlessly while delivering powerful purification. 8956361121 kriratech@gmail.com Graph shows the air quality index (AQI) before and after using the air purifier across different premises. The \"Before Purification\" values (in red) represent AQI levels prior to using the purifier, while the \"After Purification\" values (in sky blue) show the improved AQI levels after purification. This visualization highlights the purifier's effectiveness in significantly reducing pollutants across industrial areas, hospitals, offices, and hotels. 8956361121 kriratech@gmail.com KRIRA TECH Jai Durga Society 3,Manish nagar, Nagpur - 440015 Contact Us: 8956361121, 9834495482 Email : kriratech@gmail.com", "href": "#products"}];

  function readWebsiteKnowledge() {
    const sections = [];
    const addSection = (id, label) => {
      const el = document.getElementById(id);
      if (!el) return;
      const text = clean(el.innerText || el.textContent);
      if (text) sections.push({ label, text, href: '#' + id, tokens: new Set(words(label + ' ' + text)) });
    };
    addSection('about', 'About Krira Tech company profile');
    addSection('services', 'Krira Tech services and expertise');
    addSection('products', 'Krira Tech products and hardware');
    addSection('career', 'Krira Tech careers and job openings');
    addSection('clients', 'Krira Tech clients and trusted partners');
    addSection('contact', 'Krira Tech contact details and office address');
    brochureKnowledge.forEach(doc => sections.push({ label: doc.label, text: doc.text, href: doc.href, tokens: new Set(words(doc.label + ' ' + doc.text)) }));

    const productData = [];
    // index.html exposes its existing catalogue as window.kriraProducts immediately above.
    try {
      if (window.kriraProducts) {
        Object.values(window.kriraProducts).forEach(p => productData.push({ title: p.title, desc: p.desc, features: p.features || [], tags: p.tags || [] }));
      }
    } catch (_) { /* Visible product cards below remain available as a fallback. */ }

    const productCards = [...document.querySelectorAll('#products .grid > div')].map(card => ({
      title: clean($('h4', card)?.textContent),
      desc: clean(card.querySelector('p')?.textContent),
      text: clean(card.innerText || card.textContent),
      image: card.querySelector('img')?.getAttribute('src') || ''
    })).filter(p => p.title);

    const serviceCards = [...document.querySelectorAll('#services .grid > div')].map(card => ({
      title: clean($('h4', card)?.textContent),
      desc: clean(card.querySelector('p')?.textContent),
      text: clean(card.innerText || card.textContent)
    })).filter(s => s.title);

    const logoNames = [...document.querySelectorAll('#clients img[alt]')].map(img => img.alt).filter(Boolean);
    return { sections, products: productData, productCards, serviceCards, logoNames };
  }

  const knowledge = readWebsiteKnowledge();
  const synonyms = {
    robot: ['robotics','warehouse','automation','autonomous'],
    robots: ['robotics','warehouse','automation'],
    iot: ['internet','connected','cloud','monitoring','sensor'],
    air: ['aqi','sterilizer','purification','voc','pm2.5'],
    location: ['address','nagpur','manish','office'],
    job: ['career','hiring','technician','iti','internship'],
    price: ['quote','quotation','contact','customization'],
    battery: ['lithium','bms','inverter','e-rickshaw']
  };

  function hasAny(text, list) {
    const q = text.toLowerCase();
    return list.some(term => q.includes(term));
  }
  function makeLink(label, href, external = false) {
    const a = document.createElement('a'); a.textContent = label; a.href = href;
    if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } else { a.target = '_self'; }
    return a;
  }
  function appendReply(container, text, links = []) {
    const bubble = document.createElement('div'); bubble.className = 'kt-chat-msg bot';
    bubble.textContent = text;
    if (links.length) {
      const line = document.createElement('div'); line.style.marginTop = '8px'; line.style.display = 'flex'; line.style.flexWrap = 'wrap'; line.style.gap = '10px';
      links.forEach(item => line.appendChild(makeLink(item.label, item.href, item.external)));
      bubble.appendChild(line);
    }
    container.appendChild(bubble); container.scrollTop = container.scrollHeight;
  }

  function productAnswer(query) {
    const q = query.toLowerCase();
    const card = knowledge.productCards.find(p => {
      const names = [p.title, ...(productAliases[p.title] || [])];
      return names.some(n => q.includes(n.toLowerCase()));
    });
    if (!card) return null;
    const detail = knowledge.products.find(p => p.title.toLowerCase() === card.title.toLowerCase());
    const description = detail?.desc || card.desc;
    const features = detail?.features?.length ? '\nKey features: ' + detail.features.slice(0, 5).join('; ') + '.' : '';
    return { text: card.title + ': ' + description + features, links: [{ label: 'View products on website', href: '#products' }, ...(card.image ? [{ label: 'Product image', href: card.image, external: true }] : [])] };
  }

  function answer(query) {
    const q = clean(query).toLowerCase();
    if (!q) return { text: 'Please type a question about Krira Tech.' };
    if (/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)) return { text: 'Hello! Welcome to Krira Tech. I can help you find information about our company, services, products, careers and contact details. What would you like to know?' };
    if (hasAny(q, ['thank you','thanks'])) return { text: "You're welcome! Is there anything else you would like to know about Krira Tech?" };

    if (hasAny(q, ['where is','where are','located','location','address','office','directions','map','reach your office'])) {
      return { text: 'Krira Tech lists its address as: ' + ADDRESS + '.', links: [{ label: 'Open directions in Google Maps', href: MAP_URL, external: true }, { label: 'Contact section', href: '#contact' }] };
    }
    if (hasAny(q, ['phone','mobile number','call','whatsapp','email','contact','get in touch','quotation','quote','enquiry','inquiry'])) {
      return { text: 'You can contact Krira Tech by phone at ' + PHONE + ' or email at ' + EMAIL + '. For WhatsApp, use the company number.', links: [{ label: 'Email Krira Tech', href: 'mailto:' + EMAIL, external: true }, { label: 'Chat on WhatsApp', href: 'https://wa.me/918956361121', external: true }, { label: 'Contact form', href: '#contact' }] };
    }
    if (hasAny(q, ['project','projects','deployment','deployed','installed','case study','portfolio'])) {
      return { text: 'The website describes Krira Tech capabilities such as warehouse robots, object-handling bots, self-balancing units, RFID-controlled systems, IoT monitoring and air-quality products. However, the supplied website does not contain a separate project portfolio or verified project-wise deployment locations. I don’t want to guess. Please contact the team for project references and site locations.', links: [{ label: 'Explore services', href: '#services' }, { label: 'Contact the team', href: '#contact' }] };
    }
    if (hasAny(q, ['career','careers','job','jobs','hiring','vacancy','opening','internship','apply','technician'])) {
      return { text: 'The website currently lists one opening: Electronics Technician (full-time, ITI, Nagpur). The role involves assembling and soldering electronic components and PCBs for IoT, robotics and monitoring products. The application form also allows applicants to select Internship or Full-time Job as position types.', links: [{ label: 'View careers and apply', href: '#career' }, { label: 'Email HR / company', href: 'mailto:' + EMAIL, external: true }] };
    }
    if (hasAny(q, ['price','pricing','cost','rate','how much','charges','budget'])) {
      return { text: 'The website does not publish product prices. Krira Tech asks visitors to contact the team for pricing, customization and bulk-order enquiries.', links: [{ label: 'Request a quote', href: '#contact' }, { label: 'Email Krira Tech', href: 'mailto:' + EMAIL, external: true }] };
    }
    if (hasAny(q, ['client','clients','customer','customers','partners','trusted partners'])) {
      const names = knowledge.logoNames.length ? knowledge.logoNames.join(', ') : 'the partner logos shown on the website';
      return { text: 'The website has a Trusted Partners / Our Trusted Clients section. The visible logo labels are: ' + names + '. For details about specific engagements, please contact Krira Tech.', links: [{ label: 'View trusted partners', href: '#clients' }] };
    }
    if (hasAny(q, ['experience','how long','years','cto','team'])) {
      return { text: 'According to the website, Krira Tech has 5+ years of experience, and its technical team is led by a CTO with 15+ years of expertise. The site also highlights an industry-focused approach and scalable, future-ready solutions.', links: [{ label: 'About Krira Tech', href: '#about' }] };
    }

    const specificProduct = productAnswer(q);
    if (specificProduct) return specificProduct;

    if (hasAny(q, ['product','products','hardware','devices','machines','what do you sell'])) {
      const names = knowledge.productCards.map(p => p.title).join('\n• ');
      return { text: 'Krira Tech lists these product solutions:\n• ' + names, links: [{ label: 'Browse all products', href: '#products' }] };
    }
    if (hasAny(q, ['service','services','expertise','what do you offer','what work','solutions'])) {
      const names = knowledge.serviceCards.map(s => s.title).join('\n• ');
      return { text: 'Krira Tech lists these services:\n• ' + names, links: [{ label: 'Explore services', href: '#services' }] };
    }
    if (hasAny(q, ['about','who is','who are','what does','what do','company','kriratech','krira tech','business'])) {
      return { text: 'Krira Tech describes itself as a technology-driven company delivering reliable, scalable and innovative solutions. Its work spans embedded systems, robotics, IoT, distributed control systems, RFID-based automation, safety monitoring, product prototyping and software. The website says the company has 5+ years of experience.', links: [{ label: 'Read about Krira Tech', href: '#about' }, { label: 'View services', href: '#services' }, { label: 'View products', href: '#products' }] };
    }

    // Lightweight local retrieval over the actual website sections.
    const queryWords = new Set(words(q));
    const expanded = new Set(queryWords);
    queryWords.forEach(word => (synonyms[word] || []).forEach(s => words(s).forEach(w => expanded.add(w))));
    const ranked = knowledge.sections.map(section => {
      let score = 0;
      expanded.forEach(word => { if (section.tokens.has(word)) score += queryWords.has(word) ? 2 : 0.6; });
      return { ...section, score };
    }).sort((a,b) => b.score - a.score);
    if (ranked[0]?.score >= 2) {
      const excerpt = ranked[0].text.length > 520 ? ranked[0].text.slice(0, 517) + '…' : ranked[0].text;
      return { text: 'Here is the most relevant information I found on the Krira Tech website (' + ranked[0].label + '):\n' + excerpt, links: [{ label: 'Open this website section', href: ranked[0].href }] };
    }
    return { text: 'I couldn’t find a verified answer to that in the Krira Tech website information available to me. I can help with company details, services, products, careers, office location and contact information. For anything not listed, please contact ' + EMAIL + '.', links: [{ label: 'Email Krira Tech', href: 'mailto:' + EMAIL, external: true }, { label: 'Contact section', href: '#contact' }] };
  }

  function init() {
    if ($('#kt-chat-launcher')) return;
    const launcher = document.createElement('button');
    launcher.id = 'kt-chat-launcher'; launcher.type = 'button'; launcher.setAttribute('aria-label', 'Open Krira Tech assistant'); launcher.innerHTML = '<i class="fas fa-comments" aria-hidden="true"></i>';
    const panel = document.createElement('section'); panel.id = 'kt-chat-panel'; panel.setAttribute('aria-label', 'Krira Tech website assistant'); panel.setAttribute('aria-live', 'polite');
    panel.innerHTML = `
      <div class="kt-chat-head"><div class="kt-chat-logo">K</div><div class="kt-chat-headcopy"><strong>Krira Tech Assistant</strong><span>Website information · Search-based assistant</span></div><button class="kt-chat-close" type="button" aria-label="Close chat">×</button></div>
      <div class="kt-chat-messages" id="kt-chat-messages"></div>
      <div class="kt-chat-quick" id="kt-chat-quick"><button type="button">What does Krira Tech do?</button><button type="button">Show me the products</button><button type="button">Where is the office?</button><button type="button">Are you hiring?</button></div>
      <form class="kt-chat-form" id="kt-chat-form"><input id="kt-chat-input" type="text" autocomplete="off" maxlength="400" placeholder="Ask about Krira Tech…" aria-label="Your question"><button type="submit" aria-label="Send message"><i class="fas fa-paper-plane" aria-hidden="true"></i></button></form>
      <div class="kt-chat-note">Answers are matched from published website content. No AI service or chat logging.</div>`;
    document.body.append(launcher, panel);
    const messages = $('#kt-chat-messages', panel), input = $('#kt-chat-input', panel);
    const addUser = text => { const bubble = document.createElement('div'); bubble.className = 'kt-chat-msg user'; bubble.textContent = text; messages.appendChild(bubble); messages.scrollTop = messages.scrollHeight; };
    const send = text => { const q = clean(text); if (!q) return; addUser(q); const result = answer(q); appendReply(messages, result.text, result.links || []); };
    const open = () => { panel.classList.add('kt-open'); launcher.setAttribute('aria-expanded','true'); input.focus(); };
    const close = () => { panel.classList.remove('kt-open'); launcher.setAttribute('aria-expanded','false'); launcher.focus(); };
    launcher.addEventListener('click', () => panel.classList.contains('kt-open') ? close() : open());
    $('.kt-chat-close', panel).addEventListener('click', close);
    $('#kt-chat-form', panel).addEventListener('submit', e => { e.preventDefault(); const value = input.value; input.value = ''; send(value); input.focus(); });
    $('#kt-chat-quick', panel).addEventListener('click', e => { const btn = e.target.closest('button'); if (btn) send(btn.textContent); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('kt-open')) close(); });
    appendReply(messages, 'Hello! Welcome to Krira Tech. I can help you find information about the company, services, products, careers and contact details. What would you like to know?');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
