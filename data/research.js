/* =====================================================================
 *  RESEARCH — the 4 main research categories of the laboratory
 *  ---------------------------------------------------------------------
 *  Each category gets a card, a pop-up preview and a full page:
 *  research-area.html?id=<id>
 *
 *  TEMPLATE (only id + title are required):
 *  {
 *    id: "particle-physics",             // unique, lowercase, no spaces
 *    aliases: ["atlas-lhc"],             // optional: old ids, so old links still open this page
 *    title:   { en: "...", el: "..." },
 *    summary: { en: "Short text for the card", el: "..." },
 *    image:   "images/research/....jpg", // card + banner picture
 *    imageCredit: "© CERN",              // optional, shown under the banner
 *    imageFit: "whole",                  // optional: always whole picture + blur. Default: automatic
 *    description: { en: "<p>Introduction, HTML allowed</p>", el: "<p>...</p>" },
 *    descriptionImage: "images/...jpg",  // optional picture next to the introduction
 *    descriptionCredit: "© CERN",
 *    sections: [                         // the activities of the category, shown one after the other
 *      {
 *        title: { en: "1. Title", el: "1. Τίτλος" },
 *        text:  { en: "<p>...</p>", el: "<p>...</p>" },
 *        image: "images/research/....jpg",   // optional
 *        credit: "© CERN",                   // optional, source of the picture
 *        people: ["member-id"],              // optional, ids from data/members.js
 *        links: [ { label: "Website", url: "https://..." } ],
 *        gallery: [ "images/...jpg" ],       // optional extra pictures
 *        sub: true                           // optional: smaller heading (sub-section of the previous one)
 *      }
 *    ],
 *    gallery: [ "images/research/extra-1.jpg" ],
 *    links:   [ { label: "Website", url: "https://..." } ],
 *    order: 1,
 *    hidden: false
 *  },
 *
 *  Participating members appear automatically: every member with
 *  research: ["<this id>"] in data/members.js. Same for projects.
 * ===================================================================== */
window.LAB = window.LAB || {};

LAB.research = [
  /* ================================================================
   *  1. EXPERIMENTAL PARTICLE PHYSICS
   * ================================================================ */
  {
    id: "particle-physics",
    aliases: ["atlas-lhc", "data-analysis-ml"],
    title: { en: "Experimental Particle Physics", el: "Πειραματική Σωματιδιακή Φυσική" },
    summary: {
      en: "ATLAS experiment, Standard Model, Higgs physics and searches for new physics.",
      el: "Πείραμα ATLAS, Καθιερωμένο Πρότυπο, φυσική του μποζονίου Higgs και αναζητήσεις νέας φυσικής."
    },
    image: "images/research/particle-physics/atlas-cavern.jpg",
    imageCredit: "© CERN",
    description: {
      en: `<p>The Experimental Particle Physics group at the Laboratory for Accelerator Physics and Instrumentation (LAPI)
           investigates the fundamental constituents of matter and their interactions.</p>
           <p>The group has a long-standing participation in the <strong>ATLAS experiment at the Large Hadron Collider
           (LHC) at CERN</strong>, contributing to physics analysis, particle detector development, operation and
           upgrades, as well as advanced particle reconstruction techniques.</p>`,
      el: `<p>Η ομάδα Πειραματικής Σωματιδιακής Φυσικής του Εργαστηρίου Φυσικής Επιταχυντών και Οργανολογίας (LAPI)
           μελετά τα θεμελιώδη συστατικά της ύλης και τις αλληλεπιδράσεις τους.</p>
           <p>Η ομάδα συμμετέχει επί σειρά ετών στο <strong>πείραμα ATLAS του Μεγάλου Επιταχυντή Αδρονίων (LHC) στο
           CERN</strong>, συμβάλλοντας στην ανάλυση φυσικής, στην ανάπτυξη, λειτουργία και αναβάθμιση ανιχνευτών
           σωματιδίων, καθώς και σε προηγμένες τεχνικές ανακατασκευής σωματιδίων.</p>`
    },
    descriptionImage: "images/research/particle-physics/lhc-detector.jpg",
    descriptionCredit: "Source: lhc-closer.es — Taking a closer look at LHC",
    sections: [
      {
        title: { en: "1. Higgs Boson Pair Production (Di-Higgs)", el: "1. Παραγωγή Ζεύγους Μποζονίων Higgs (Di-Higgs)" },
        image: "images/research/particle-physics/di-higgs-event.jpg",
        credit: "© ATLAS Experiment / CERN",
        text: {
          en: `<p>Searches for Higgs boson pair production in proton–proton collisions at the LHC, with particular emphasis
               on the <strong>HH → bb̄γγ</strong> decay channel.</p>
               <p>The research focuses on the Higgs boson self-coupling, the structure of the Higgs potential and the
               mechanism of electroweak symmetry breaking.</p>
               <p>This activity formed the subject of the PhD thesis of Spyros Merianos, successfully defended in
               January 2026.</p>`,
          el: `<p>Αναζητήσεις παραγωγής ζεύγους μποζονίων Higgs σε συγκρούσεις πρωτονίου–πρωτονίου στον LHC, με ιδιαίτερη
               έμφαση στο κανάλι διάσπασης <strong>HH → bb̄γγ</strong>.</p>
               <p>Η έρευνα εστιάζει στην αυτοσύζευξη του μποζονίου Higgs, στη δομή του δυναμικού Higgs και στον μηχανισμό
               του αυθόρμητου σπασίματος της ηλεκτρασθενούς συμμετρίας.</p>
               <p>Η δραστηριότητα αυτή αποτέλεσε το αντικείμενο της διδακτορικής διατριβής του Σπύρου Μεριανού, που
               υποστηρίχθηκε με επιτυχία τον Ιανουάριο του 2026.</p>`
        },
        links: [{ label: { en: "ATLAS research highlights", el: "ATLAS – ερευνητικά αποτελέσματα" }, url: "https://atlas.cern/Updates/Briefing/Higgs-Self-Interaction-Run-3" }]
      },
      {
        title: { en: "2. Dark Matter Searches", el: "2. Αναζητήσεις Σκοτεινής Ύλης" },
        image: "images/research/particle-physics/dark-matter-event.jpg",
        credit: "© ATLAS Experiment / CERN",
        text: {
          en: `<p>Searches for dark matter particles in proton–proton collisions using the ATLAS detector, with particular
               emphasis on dark matter production in association with Higgs bosons.</p>
               <p>The research combines experimental data analysis with phenomenological studies of dark matter models,
               Higgs portal interactions and extended Higgs sectors.</p>`,
          el: `<p>Αναζητήσεις σωματιδίων σκοτεινής ύλης σε συγκρούσεις πρωτονίου–πρωτονίου με τον ανιχνευτή ATLAS, με
               ιδιαίτερη έμφαση στην παραγωγή σκοτεινής ύλης σε συνδυασμό με μποζόνια Higgs.</p>
               <p>Η έρευνα συνδυάζει την ανάλυση πειραματικών δεδομένων με φαινομενολογικές μελέτες μοντέλων σκοτεινής
               ύλης, αλληλεπιδράσεων «πύλης Higgs» (Higgs portal) και εκτεταμένων τομέων Higgs.</p>`
        },
        people: ["spyros-argyropoulos"]
      },
      {
        title: { en: "3. Standard Model Physics", el: "3. Φυσική του Καθιερωμένου Προτύπου" },
        image: "images/research/particle-physics/z-mumu-event.jpg",
        credit: "© ATLAS Experiment / CERN",
        text: {
          en: `<p>Precision measurements of particle production and fundamental interactions at the LHC.</p>
               <p>These studies aim to test the predictions of the Standard Model, improve our understanding of particle
               interactions and identify possible deviations from theoretical expectations.</p>`,
          el: `<p>Μετρήσεις ακριβείας της παραγωγής σωματιδίων και των θεμελιωδών αλληλεπιδράσεων στον LHC.</p>
               <p>Οι μελέτες αυτές στοχεύουν στον έλεγχο των προβλέψεων του Καθιερωμένου Προτύπου, στη βελτίωση της
               κατανόησής μας για τις αλληλεπιδράσεις των σωματιδίων και στον εντοπισμό πιθανών αποκλίσεων από τις
               θεωρητικές προβλέψεις.</p>`
        }
      },
      {
        title: { en: "4. Physics Beyond the Standard Model", el: "4. Φυσική πέραν του Καθιερωμένου Προτύπου" },
        image: "images/research/particle-physics/multijet-event.jpg",
        credit: "© ATLAS Experiment / CERN",
        text: {
          en: `<p>Searches for new particles, interactions and phenomena beyond the Standard Model.</p>
               <p>Research interests include extended Higgs sectors and new physics scenarios addressing fundamental open
               questions in particle physics and cosmology.</p>`,
          el: `<p>Αναζητήσεις νέων σωματιδίων, αλληλεπιδράσεων και φαινομένων πέραν του Καθιερωμένου Προτύπου.</p>
               <p>Τα ερευνητικά ενδιαφέροντα περιλαμβάνουν εκτεταμένους τομείς Higgs και σενάρια νέας φυσικής που
               απαντούν σε θεμελιώδη ανοιχτά ερωτήματα της σωματιδιακής φυσικής και της κοσμολογίας.</p>`
        }
      },
      {
        title: { en: "5. ATLAS Detector and Software Upgrades", el: "5. Αναβαθμίσεις Ανιχνευτή και Λογισμικού του ATLAS" },
        image: "images/research/particle-physics/nsw-wheel.jpg",
        credit: "© CERN",
        text: {
          en: `<p>The group contributes to the development of detector technologies and reconstruction software for the
               ATLAS experiment, supporting its scientific programme at the LHC and the future High-Luminosity LHC
               (HL-LHC).</p>`,
          el: `<p>Η ομάδα συμβάλλει στην ανάπτυξη τεχνολογιών ανιχνευτών και λογισμικού ανακατασκευής για το πείραμα
               ATLAS, υποστηρίζοντας το επιστημονικό του πρόγραμμα στον LHC και στον μελλοντικό LHC Υψηλής Φωτεινότητας
               (HL-LHC).</p>`
        }
      },
      {
        sub: true,
        title: { en: "Muon Spectrometer and New Small Wheel (NSW)", el: "Φασματόμετρο Μιονίων και New Small Wheel (NSW)" },
        image: "images/research/particle-physics/nsw-lowering.jpg",
        credit: "© CERN",
        text: {
          en: `<p>Development, construction, characterisation, commissioning and performance studies of Micromegas
               detectors for the ATLAS Muon Spectrometer.</p>
               <p>The activity combines detector instrumentation, experimental measurements and detector performance
               analysis.</p>`,
          el: `<p>Ανάπτυξη, κατασκευή, χαρακτηρισμός, θέση σε λειτουργία και μελέτες απόδοσης ανιχνευτών Micromegas για το
               Φασματόμετρο Μιονίων του ATLAS.</p>
               <p>Η δραστηριότητα συνδυάζει οργανολογία ανιχνευτών, πειραματικές μετρήσεις και ανάλυση της απόδοσης των
               ανιχνευτών.</p>`
        }
      },
      {
        sub: true,
        title: { en: "Track Reconstruction and ACTS", el: "Ανακατασκευή Τροχιών και ACTS" },
        image: "images/research/particle-physics/acts-geometry.jpg",
        credit: "Source: ACTS project / CERN Document Server",
        gallery: [{ src: "images/research/particle-physics/acts-diagram.jpg", caption: { en: "ACTS components. Source: EPJ Research Infrastructures (Springer Nature)", el: "Τα δομικά στοιχεία του ACTS. Πηγή: EPJ Research Infrastructures (Springer Nature)" } }],
        text: {
          en: `<p>Development and performance evaluation of particle track reconstruction software within the ACTS
               (A Common Tracking Software) project.</p>
               <p>The research contributes to the development of efficient reconstruction algorithms for the challenging
               experimental and computational conditions of the HL-LHC.</p>`,
          el: `<p>Ανάπτυξη και αξιολόγηση της απόδοσης λογισμικού ανακατασκευής τροχιών σωματιδίων στο πλαίσιο του έργου
               ACTS (A Common Tracking Software).</p>
               <p>Η έρευνα συμβάλλει στην ανάπτυξη αποδοτικών αλγορίθμων ανακατασκευής για τις απαιτητικές πειραματικές
               και υπολογιστικές συνθήκες του HL-LHC.</p>`
        },
        people: ["dimitra-amperiadou"],
        links: [{ label: "ACTS Project – GitHub", url: "https://github.com/acts-project/acts" }]
      },
      {
        title: { en: "6. Advanced Data Analysis", el: "6. Προηγμένη Ανάλυση Δεδομένων" },
        image: "images/research/particle-physics/ml-resolution.jpg",
        credit: "© ATLAS Experiment / CERN",
        text: {
          en: `<p>Development and application of advanced computational and statistical methods for the analysis of
               high-energy physics data.</p>
               <p>Research activities include machine learning, multivariate analysis, Monte Carlo simulations, signal and
               background discrimination, and statistical interpretation of experimental results.</p>`,
          el: `<p>Ανάπτυξη και εφαρμογή προηγμένων υπολογιστικών και στατιστικών μεθόδων για την ανάλυση δεδομένων
               φυσικής υψηλών ενεργειών.</p>
               <p>Οι ερευνητικές δραστηριότητες περιλαμβάνουν μηχανική μάθηση, πολυμεταβλητή ανάλυση, προσομοιώσεις Monte
               Carlo, διάκριση σήματος από υπόβαθρο και στατιστική ερμηνεία πειραματικών αποτελεσμάτων.</p>`
        }
      }
    ],
    links: [{ label: "ATLAS Experiment", url: "https://atlas.cern/" }],
    order: 1
  },

  /* ================================================================
   *  2. ACCELERATOR PHYSICS AND TECHNOLOGY
   * ================================================================ */
  {
    id: "accelerator-physics",
    aliases: ["ntof", "ifigeneia"],
    title: { en: "Accelerator Physics and Technology", el: "Φυσική και Τεχνολογία Επιταχυντών" },
    summary: {
      en: "Accelerator design, beam dynamics, RFQ and LINAC development, beam transport and diagnostics.",
      el: "Σχεδιασμός επιταχυντών, δυναμική δέσμης, ανάπτυξη RFQ και LINAC, μεταφορά δέσμης και διαγνωστικά."
    },
    image: "images/research/accelerator/linac4.jpg",
    imageCredit: "© CERN",
    description: {
      en: `<p>Accelerator design, beam dynamics, RFQ and LINAC development, beam transport and diagnostics.</p>`,
      el: `<p>Σχεδιασμός επιταχυντών, δυναμική δέσμης, ανάπτυξη RFQ και LINAC, μεταφορά δέσμης και διαγνωστικά.</p>`
    },
    sections: [
      {
        title: { en: "Accelerator Physics", el: "Φυσική Επιταχυντών" },
        image: "images/research/accelerator-physics.jpg",
        text: {
          en: `<p>The High Energy and Nuclear Physics groups of the Aristotle University of Thessaloniki (AUTH) have established
               expertise in Accelerator Physics and in the development and application of accelerator-based experimental
               techniques for nuclear and particle physics. The research activity combines the study of particle
               acceleration and beam transport with the development of experimental methodologies and instrumentation for
               measurements at modern accelerator facilities.</p>
               <p>The group is involved in the study and application of particle beams for nuclear and particle physics
               experiments, including the production and characterization of neutron beams using proton accelerators.
               Research activities include measurements of nuclear reaction cross sections, neutron and radiation fields,
               and the development of experimental setups for accelerator-based studies. These activities are carried out in
               collaboration with major international accelerator facilities and research laboratories.</p>
               <p>The research also focuses on the development of accelerator-related technologies and experimental
               methodologies, including beam characterization, radiation measurements, detector systems, and the integration
               of accelerator and detector technologies. This expertise supports the broader research activities of the group
               in nuclear physics, particle physics and radiation applications, while providing a foundation for the
               development of instrumentation for current and future accelerator facilities.</p>`,
          el: `<p>Οι ομάδες Φυσικής Υψηλών Ενεργειών και Πυρηνικής Φυσικής του Αριστοτελείου Πανεπιστημίου Θεσσαλονίκης (ΑΠΘ)
               διαθέτουν καθιερωμένη τεχνογνωσία στη Φυσική Επιταχυντών και στην ανάπτυξη και εφαρμογή πειραματικών τεχνικών
               με επιταχυντές για την πυρηνική και σωματιδιακή φυσική. Η ερευνητική δραστηριότητα συνδυάζει τη μελέτη της
               επιτάχυνσης σωματιδίων και της μεταφοράς δέσμης με την ανάπτυξη πειραματικών μεθοδολογιών και οργανολογίας για
               μετρήσεις σε σύγχρονες εγκαταστάσεις επιταχυντών.</p>
               <p>Η ομάδα ασχολείται με τη μελέτη και την εφαρμογή δεσμών σωματιδίων σε πειράματα πυρηνικής και σωματιδιακής
               φυσικής, συμπεριλαμβανομένης της παραγωγής και του χαρακτηρισμού δεσμών νετρονίων με επιταχυντές πρωτονίων. Οι
               ερευνητικές δραστηριότητες περιλαμβάνουν μετρήσεις ενεργών διατομών πυρηνικών αντιδράσεων, πεδίων νετρονίων και
               ακτινοβολίας, καθώς και την ανάπτυξη πειραματικών διατάξεων για μελέτες με επιταχυντές. Οι δραστηριότητες αυτές
               πραγματοποιούνται σε συνεργασία με μεγάλες διεθνείς εγκαταστάσεις επιταχυντών και ερευνητικά εργαστήρια.</p>
               <p>Η έρευνα εστιάζει επίσης στην ανάπτυξη τεχνολογιών και πειραματικών μεθοδολογιών σχετικών με επιταχυντές,
               όπως ο χαρακτηρισμός δέσμης, οι μετρήσεις ακτινοβολίας, τα συστήματα ανιχνευτών και η ενοποίηση τεχνολογιών
               επιταχυντών και ανιχνευτών. Η τεχνογνωσία αυτή υποστηρίζει τις ευρύτερες ερευνητικές δραστηριότητες της ομάδας
               στην πυρηνική φυσική, τη σωματιδιακή φυσική και τις εφαρμογές ακτινοβολιών, αποτελώντας παράλληλα βάση για την
               ανάπτυξη οργανολογίας για τρέχουσες και μελλοντικές εγκαταστάσεις επιταχυντών.</p>`
        }
      },
      {
        title: { en: "n-TOF Project", el: "Έργο n-TOF" },
        text: {
          en: `<p>Production of low- and high-energy neutron beams from a proton accelerator. Study of the cross sections of
               (n,γ), (n,α), (n,p) and (n,fission) interactions. Dose measurements of neutrons and γ-radiation.</p>`,
          el: `<p>Παραγωγή δεσμών νετρονίων χαμηλής και υψηλής ενέργειας από επιταχυντή πρωτονίων. Μελέτη των ενεργών διατομών
               των αλληλεπιδράσεων (n,γ), (n,α), (n,p) και (n,σχάση). Μετρήσεις δόσης από νετρόνια και ακτινοβολία γ.</p>`
        },
        links: [{ label: "n_TOF at CERN", url: "https://cern.ch/ntof" }]
      }
    ],
    order: 2
  },

  /* ================================================================
   *  3. PARTICLE DETECTORS AND INSTRUMENTATION
   * ================================================================ */
  {
    id: "detectors",
    aliases: ["instrumentation", "cast"],
    title: { en: "Particle Detectors and Instrumentation", el: "Ανιχνευτές Σωματιδίων και Οργανολογία" },
    summary: {
      en: "Micromegas, gaseous detectors, radiation detection, electronics and data acquisition systems.",
      el: "Micromegas, αέριοι ανιχνευτές, ανίχνευση ακτινοβολίας, ηλεκτρονικά και συστήματα συλλογής δεδομένων."
    },
    image: "images/research/detectors/nsw-sector.jpg",
    imageCredit: "© CERN",
    description: {
      en: `<p>Micromegas, gaseous detectors, radiation detection, electronics and data acquisition systems.</p>`,
      el: `<p>Micromegas, αέριοι ανιχνευτές, ανίχνευση ακτινοβολίας, ηλεκτρονικά και συστήματα συλλογής δεδομένων.</p>`
    },
    sections: [
      {
        title: { en: "Instrumentation", el: "Οργανολογία" },
        image: "images/research/instrumentation.jpg",
        text: {
          en: `<p>The High Energy Physics group of the Aristotle University of Thessaloniki (AUTH) has extensive experience in
               the development, construction, testing and operation of particle detectors for high-energy physics
               experiments. Within the ATLAS experiment at the Large Hadron Collider (LHC) at CERN, the group has made
               significant contributions to the construction and testing of the Muon Spectrometer, developing dedicated
               laboratory infrastructure and methodologies for the assembly, quality control and performance evaluation of
               gaseous radiation detectors.</p>
               <p>The group's instrumentation activities include the development of experimental setups and detector-control
               systems for detector characterization and performance studies using cosmic rays, as well as the development
               of associated electronics, data acquisition, monitoring and control software. These activities provide the
               necessary infrastructure for detector commissioning, calibration and long-term operation in large-scale
               particle physics experiments.</p>
               <p>The research is focused on advanced detector technologies and instrumentation for future high-energy
               physics experiments, combining detector development with modern readout, trigger, data acquisition and
               monitoring systems. Through its involvement in ATLAS, the group contributes to the development and operation
               of instrumentation capable of performing precise particle detection and measurements in the demanding
               environment of high-luminosity proton–proton collisions at the LHC.</p>`,
          el: `<p>Η ομάδα Φυσικής Υψηλών Ενεργειών του Αριστοτελείου Πανεπιστημίου Θεσσαλονίκης (ΑΠΘ) διαθέτει μεγάλη εμπειρία
               στην ανάπτυξη, κατασκευή, έλεγχο και λειτουργία ανιχνευτών σωματιδίων για πειράματα φυσικής υψηλών ενεργειών.
               Στο πλαίσιο του πειράματος ATLAS του Μεγάλου Επιταχυντή Αδρονίων (LHC) στο CERN, η ομάδα συνέβαλε σημαντικά
               στην κατασκευή και τον έλεγχο του Φασματόμετρου Μιονίων, αναπτύσσοντας εξειδικευμένη εργαστηριακή υποδομή και
               μεθοδολογίες για τη συναρμολόγηση, τον ποιοτικό έλεγχο και την αξιολόγηση της απόδοσης αέριων ανιχνευτών
               ακτινοβολίας.</p>
               <p>Οι δραστηριότητες οργανολογίας της ομάδας περιλαμβάνουν την ανάπτυξη πειραματικών διατάξεων και συστημάτων
               ελέγχου ανιχνευτών για τον χαρακτηρισμό και τη μελέτη της απόδοσής τους με κοσμική ακτινοβολία, καθώς και την
               ανάπτυξη των σχετικών ηλεκτρονικών, συστημάτων συλλογής δεδομένων και λογισμικού παρακολούθησης και ελέγχου. Οι
               δραστηριότητες αυτές παρέχουν την αναγκαία υποδομή για τη θέση σε λειτουργία, τη βαθμονόμηση και τη μακροχρόνια
               λειτουργία ανιχνευτών σε πειράματα σωματιδιακής φυσικής μεγάλης κλίμακας.</p>
               <p>Η έρευνα εστιάζει σε προηγμένες τεχνολογίες ανιχνευτών και οργανολογίας για μελλοντικά πειράματα φυσικής
               υψηλών ενεργειών, συνδυάζοντας την ανάπτυξη ανιχνευτών με σύγχρονα συστήματα ανάγνωσης, σκανδαλισμού (trigger),
               συλλογής δεδομένων και παρακολούθησης. Μέσω της συμμετοχής της στο ATLAS, η ομάδα συμβάλλει στην ανάπτυξη και
               λειτουργία οργανολογίας ικανής για ακριβή ανίχνευση και μετρήσεις σωματιδίων στο απαιτητικό περιβάλλον των
               συγκρούσεων πρωτονίου–πρωτονίου υψηλής φωτεινότητας στον LHC.</p>`
        }
      },
      {
        title: { en: "Silicon Detectors and Applications", el: "Ανιχνευτές Πυριτίου και Εφαρμογές" },
        text: { en: "", el: "" }   // ← text to be added
      },
      {
        title: { en: "Astroparticle Physics, CAST experiment", el: "Αστροσωματιδιακή Φυσική, πείραμα CAST" },
        image: "images/research/cast.jpg",
        text: {
          en: `<p>The CAST experiment (CERN Axion Solar Telescope) is searching for the existence of solar axions. It uses a
               superconducting magnet, 10 m long, with a 9 Tesla magnetic field. Solar axions passing through the magnetic
               field can be transformed into photons, which could be detected by suitable photon detectors. CAST has improved
               the experimental limits by a factor of 10 and derived a limit better than the one resulting from astrophysical
               considerations.</p>`,
          el: `<p>Το πείραμα CAST (CERN Axion Solar Telescope) αναζητά την ύπαρξη ηλιακών αξιονίων. Χρησιμοποιεί υπεραγώγιμο
               μαγνήτη μήκους 10 m με μαγνητικό πεδίο 9 Tesla. Τα ηλιακά αξιόνια που διέρχονται από το μαγνητικό πεδίο μπορούν
               να μετατραπούν σε φωτόνια, τα οποία μπορούν να ανιχνευθούν από κατάλληλους ανιχνευτές φωτονίων. Το CAST βελτίωσε
               τα πειραματικά όρια κατά έναν παράγοντα 10 και εξήγαγε όριο καλύτερο από αυτό που προκύπτει από αστροφυσικά
               επιχειρήματα.</p>`
        },
        links: [{ label: "CAST at CERN", url: "https://home.cern/science/experiments/cast" }]
      }
    ],
    order: 3
  },

  /* ================================================================
   *  4. MEDICAL AND SOCIETAL APPLICATIONS
   * ================================================================ */
  {
    id: "applications",
    aliases: ["muon-tomography"],
    title: { en: "Medical and Societal Applications", el: "Ιατρικές και Κοινωνικές Εφαρμογές" },
    summary: {
      en: "Accelerator-based radioisotope production, nuclear medicine and particle therapy, cultural heritage analysis, ion beam analysis, muon tomography and radiation imaging.",
      el: "Παραγωγή ραδιοϊσοτόπων με επιταχυντές, πυρηνική ιατρική και θεραπεία με σωματίδια, ανάλυση πολιτιστικής κληρονομιάς, ανάλυση με δέσμες ιόντων, τομογραφία μιονίων και απεικόνιση ακτινοβολίας."
    },
    image: "images/research/applications/ion-beam-painting.jpg",
    imageCredit: "Source: Feixe Externo Aplicado a Bens Culturais",
    description: {
      en: `<p>Accelerator-based radioisotope production, nuclear medicine and particle therapy, cultural heritage analysis,
           ion beam analysis, muon tomography and radiation imaging.</p>`,
      el: `<p>Παραγωγή ραδιοϊσοτόπων με επιταχυντές, πυρηνική ιατρική και θεραπεία με σωματίδια, ανάλυση πολιτιστικής
           κληρονομιάς, ανάλυση με δέσμες ιόντων, τομογραφία μιονίων και απεικόνιση ακτινοβολίας.</p>`
    },
    sections: [
      {
        title: { en: "Muon Tomography", el: "Τομογραφία Μιονίων" },
        image: "images/research/muon-tomography.jpg",
        text: {
          en: `<p>The High Energy Physics group of the Aristotle University of Thessaloniki (AUTH) is developing detector
               technologies and experimental techniques for <strong>Muon Tomography</strong>, an innovative non-destructive
               imaging method based on the detection of cosmic-ray muons. Muons produced naturally in the atmosphere are
               highly penetrating particles and can be used to investigate the internal structure and composition of large and
               dense objects that are difficult to study using conventional imaging techniques.</p>
               <p>The research activity focuses on the development and optimization of cosmic-ray muon detector telescopes,
               with particular emphasis on gaseous tracking detectors such as <strong>Micromegas</strong>. The group develops
               detector systems capable of reconstructing the trajectories of muons before and after their passage through a
               target, enabling the study of their interactions with matter and the extraction of information about the
               material distribution within the object. Recent work at AUTH includes the optimization of a Micromegas-based
               cosmic-ray detector telescope specifically for Muon Tomography.</p>
               <p>The research combines <strong>particle detector development, detector characterization, cosmic-ray
               measurements, track reconstruction, data analysis and simulation</strong>. These activities aim at developing
               compact and efficient muon imaging systems with potential applications in areas such as the inspection of
               large-scale structures, geological and archaeological imaging, and the non-invasive characterization of dense
               materials. The work builds on the group's expertise in particle detectors, cosmic-ray detection, and the
               development of instrumentation for high-energy physics experiments.</p>`,
          el: `<p>Η ομάδα Φυσικής Υψηλών Ενεργειών του Αριστοτελείου Πανεπιστημίου Θεσσαλονίκης (ΑΠΘ) αναπτύσσει τεχνολογίες
               ανιχνευτών και πειραματικές τεχνικές για την <strong>Τομογραφία Μιονίων</strong>, μια καινοτόμο μη καταστροφική
               μέθοδο απεικόνισης που βασίζεται στην ανίχνευση μιονίων της κοσμικής ακτινοβολίας. Τα μιόνια που παράγονται
               φυσικά στην ατμόσφαιρα είναι ιδιαίτερα διεισδυτικά σωματίδια και μπορούν να χρησιμοποιηθούν για τη μελέτη της
               εσωτερικής δομής και σύστασης μεγάλων και πυκνών αντικειμένων, που είναι δύσκολο να μελετηθούν με συμβατικές
               τεχνικές απεικόνισης.</p>
               <p>Η ερευνητική δραστηριότητα εστιάζει στην ανάπτυξη και βελτιστοποίηση τηλεσκοπίων ανίχνευσης κοσμικών
               μιονίων, με ιδιαίτερη έμφαση σε αέριους ανιχνευτές τροχιών όπως οι <strong>Micromegas</strong>. Η ομάδα
               αναπτύσσει συστήματα ανιχνευτών ικανά να ανακατασκευάζουν τις τροχιές των μιονίων πριν και μετά τη διέλευσή
               τους από έναν στόχο, επιτρέποντας τη μελέτη της αλληλεπίδρασής τους με την ύλη και την εξαγωγή πληροφορίας για
               την κατανομή του υλικού στο εσωτερικό του αντικειμένου. Πρόσφατη εργασία στο ΑΠΘ περιλαμβάνει τη
               βελτιστοποίηση ενός τηλεσκοπίου κοσμικής ακτινοβολίας με ανιχνευτές Micromegas ειδικά για Τομογραφία Μιονίων.</p>
               <p>Η έρευνα συνδυάζει <strong>ανάπτυξη και χαρακτηρισμό ανιχνευτών, μετρήσεις κοσμικής ακτινοβολίας,
               ανακατασκευή τροχιών, ανάλυση δεδομένων και προσομοιώσεις</strong>. Στόχος είναι η ανάπτυξη συμπαγών και
               αποδοτικών συστημάτων απεικόνισης με μιόνια, με πιθανές εφαρμογές στον έλεγχο κατασκευών μεγάλης κλίμακας, στη
               γεωλογική και αρχαιολογική απεικόνιση και στον μη επεμβατικό χαρακτηρισμό πυκνών υλικών. Η εργασία βασίζεται
               στην τεχνογνωσία της ομάδας στους ανιχνευτές σωματιδίων, την ανίχνευση κοσμικής ακτινοβολίας και την ανάπτυξη
               οργανολογίας για πειράματα φυσικής υψηλών ενεργειών.</p>`
        }
      }
    ],
    order: 4
  }
];
