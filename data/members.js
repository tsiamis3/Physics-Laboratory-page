/* =====================================================================
 *  MEMBERS
 *  ---------------------------------------------------------------------
 *  Each member gets automatically:
 *    • a card on the Members page,
 *    • a pop-up preview when the card is clicked,
 *    • a full profile page:  member.html?id=<id>
 *  You do NOT create any new .html file — only add an entry here.
 *
 *  TO ADD A MEMBER: copy the template, paste it in the list below, fill in.
 *  Only  id, name, group  are required. Empty / missing fields are hidden.
 *
 *  {
 *    id: "name-surname",              // unique, lowercase, no spaces → member.html?id=name-surname
 *    name:     { en: "Name Surname", el: "Όνομα Επώνυμο" },
 *    group:    "phd",                 // director | faculty | emeriti | researchers | phd | msc | staff | external | former
 *                                     // (list & order: memberGroups in data/site.js)
 *    position: { en: "PhD Student", el: "Υποψήφιος Διδάκτωρ" },
 *    photo:    "images/members/name-surname.jpg",  // any size; cropped automatically
 *    photoPosition: "50% 20%",        // optional: which part of the photo to keep (x% y%)
 *    email:    "name@physics.auth.gr",
 *    cv:       "files/cv/name-surname.pdf",        // PDF uploaded in files/cv/, or a full https:// link
 *    phone:    "+30 2310 99xxxx",
 *    office:   { en: "Physics building, room ...", el: "Κτίριο Φυσικής, γραφείο ..." },
 *    short:    { en: "One line under the name", el: "..." },
 *    bio:      { en: "<p>Biography, HTML allowed</p>", el: "<p>...</p>" },
 *    research: ["particle-physics"],   // ids from data/research.js  (links both ways automatically)
 *    links: [
 *      { label: "Google Scholar", url: "https://scholar.google.com/..." },
 *      { label: "ORCID", url: "https://orcid.org/..." }
 *    ],
 *    order: 1,                        // optional: smaller = earlier inside its group
 *    hidden: false                    // optional: true = keep here but don't show
 *  },
 *
 *  Members of a project are set in data/projects.js  (people: ["id", ...]).
 * ===================================================================== */
window.LAB = window.LAB || {};

LAB.members = [
  /* ---------------- People (group "faculty") ---------------- */
  {
    id: "dimitrios-sampsonidis",
    name: { en: "Dimitrios Sampsonidis", el: "Δημήτριος Σαμψωνίδης" },
    group: "faculty",
    position: { en: "Professor, Director", el: "Καθηγητής, Διευθυντής" },
    photo: "images/members/dimitrios-sampsonidis.jpg",
    email: "sampson@physics.auth.gr",
    cv: "https://www.physics.auth.gr/uploads/person/translation/cv/217/CV-Sampsonidis.pdf",
    research: ["particle-physics", "accelerator-physics"],
    order: 1
  },
  {
    id: "christos-lampoudis",
    name: { en: "Christos Lampoudis", el: "Χρήστος Λαμπούδης" },
    group: "faculty",
    position: { en: "Assistant Professor", el: "Επίκουρος Καθηγητής" },
    email: "clampoud@auth.ch",
    cv: "https://www.physics.auth.gr/uploads/person/translation/cv/552/66dc90c4-ee17-4530-b702-fee14d71ad6b.pdf",
    order: 2
  },
  {
    id: "konstantinos-kordas",
    name: { en: "Konstantinos Kordas", el: "Κωνσταντίνος Κορδάς" },
    group: "faculty",
    position: { en: "Professor", el: "Καθηγητής" },
    photo: "images/members/konstantinos-kordas.jpg",
    email: "kostas.kordas@cern.ch",
    cv: "https://www.physics.auth.gr/wp-content/uploads/2026/05/Kordas_shortCV_2026_gr.pdf",
    research: ["particle-physics"],
    order: 3
  },
  {
    id: "spyros-argyropoulos",
    research: ["particle-physics"],
    name: { en: "Spyros Argyropoulos", el: "Σπύρος Αργυρόπουλος" },
    group: "faculty",
    position: { en: "Associate Professor", el: "Αναπληρωτής Καθηγητής" },
    photo: "images/members/spyros-argyropoulos.jpg",
    email: "spyros.argyropoulos@cern.ch",
    cv: "https://sargyrop.web.cern.ch/",
    order: 4
  },
  {
    id: "yannis-papaphilippou",
    name: { en: "Yannis Papaphilippou", el: "Γιάννης Παπαφιλίππου" },
    position: { en: "Professor & CERN", el: "Καθηγητής & CERN" },
    group: "faculty",
    photo: "images/members/yannis-papaphilippou.jpg",
    email: "",
    cv: "",
    order: 5
  },
  {
    id: "eleni-vagena",
    name: { en: "Eleni Vagena", el: "Ελένη Βαγενά" },
    group: "faculty",
    email: "",
    photo:"images/members/Nelli_Vagena.jpg",
    cv: "",
    order: 6
  },
  {
    id: "spyros-tzamarias",
    name: { en: "Spyros Tzamarias", el: "Σπύρος Τζαμαρίας" },
    position: { en: "Professor Emeritus", el: "Ομότιμος Καθηγητής" },
    group: "faculty",
    photo: "images/members/spyros-tzamarias.jpg?v=2",
    email: "",
    cv: "",
    order: 8
  },
  {
    id: "spyros-kompogiannis",
    name: { en: "Spyros Kompogiannis", el: "Σπύρος Κομπογιάννης" },
    position: { en: "Engineer, EEDIP", el: "Μηχανικός, ΕΕΔΙΠ" },
    group: "faculty",
    photo: "images/members/Spyridon_Kompogiannis_photo.jpg",
    email: "",
    cv: "",
    order: 9
  },

    {
    id: "charikleia-petridou",
    name: { en: "Charikleia Petridou", el: "Χαρίκλεια Πετρίδου" },
    group: "faculty",
    position: { en: "Professor Emerita", el: "Ομότιμη Καθηγήτρια" },
    photo: "images/members/charikleia-petridou.jpg",
    email: "petridou@physics.auth.gr",
    cv: "https://www.physics.auth.gr/wp-content/uploads/2025/02/Petridou-chariclia-cv.pdf",
    research: ["particle-physics"],
    order: 7
  },

  /* ---------------- Postdocs ---------------- */
  {
    id: "fanouria-antoniou",
    name: { en: "Dr. Fanouria Antoniou", el: "Δρ. Φανούρια Αντωνίου" },
    group: "researchers",
    position: { en: "Postdoctoral Researcher", el: "Μεταδιδακτορική Ερευνήτρια" },
    photo: "images/members/fanouria-antoniou.jpg",
    email: "",
    cv: "",
    order: 1
  },
  {
    id: "angelos-tsiamis",
    name: { en: "Dr. Angelos Tsiamis", el: "Δρ. Άγγελος Τσιάμης" },
    group: "researchers",
    position: { en: "Postdoctoral Researcher", el: "Μεταδιδακτορικός Ερευνητής" },
    photo: "images/members/angelos-tsiamis.jpg",
    email: "atsiamis@cern.ch",
    cv: "",
    order: 2
  },

  /* ---------------- PhD students ---------------- */
  {
    id: "dimitra-amperiadou",
    research: ["particle-physics"],
    name: { en: "Dimitra Amperiadou", el: "Δήμητρα Αμπεριάδου" },
    group: "phd",
    position: { en: "PhD Student", el: "Υποψήφια Διδάκτωρ" },
    email: "",
    cv: "",
    order: 1
  },
  {
    id: "ioannis-karakoulias",
    name: { en: "Ioannis Karakoulias", el: "Ιωάννης Καρακούλιας" },
    group: "phd",
    position: { en: "PhD Student", el: "Υποψήφιος Διδάκτωρ" },
    photo: "images/members/ioannis-karakoulias.jpg",
    email: "ioannis.karakoulias@cern.ch",
    cv: "",
    order: 2
  },
  {
    id: "giorgos-dianos",
    name: { en: "Giorgos Dianos", el: "Γιώργος Δίανος" },
    group: "phd",
    position: { en: "PhD Student", el: "Υποψήφιος Διδάκτωρ" },
    email: "georgios.dianos@cern.ch",
    cv: "",
    order: 3
  },
  {
    id: "iakovos-tsouros",
    name: { en: "Iakovos Tsouros", el: "Ιάκωβος Τσούρος" },
    group: "phd",
    position: { en: "PhD Student", el: "Υποψήφιος Διδάκτωρ" },
    email: "iakovos.tsouros@gmail.com",
    cv: "",
    order: 4
  },
  {
    id: "eleni-papadimitriou",
    name: { en: "Eleni Papadimitriou", el: "Ελένη Παπαδημητρίου" },
    group: "phd",
    position: { en: "PhD Student", el: "Υποψήφια Διδάκτωρ" },
    email: "eleni.papadimitriou@cern.ch",
    cv: "",
    order: 5
  },
  {
    id: "eliana-kapsali",
    name: { en: "Eliana Kapsali", el: "Ελιάνα Καψάλη" },
    group: "phd",
    position: { en: "PhD Student", el: "Υποψήφια Διδάκτωρ" },
    email: "eliana.kapsali@cern.ch",
    cv: "",
    order: 6
  },

  /* ---------------- Technical staff ---------------- */
  {
    id: "tasos-argyris",
    name: { en: "Tasos Argyris", el: "Τάσος Αργύρης" },
    group: "staff",
    position: { en: "Technician", el: "Τεχνικός" },
    email: "",
    cv: ""
  },

  /* ---------------- External collaborators ---------------- */
  {
    id: "niko-civelli",
    name: { en: "Niko Civelli", el: "Niko Civelli" },
    group: "external",
    position: { en: "External Collaborator", el: "Εξωτερικός Συνεργάτης" },
    email: "",
    cv: ""
  },
  {
    id: "emanuele-romano",
    name: { en: "Emanuele Romano", el: "Emanuele Romano" },
    group: "external",
    position: { en: "External Collaborator", el: "Εξωτερικός Συνεργάτης" },
    email: "",
    cv: ""
  }
];
