/* =====================================================================
 *  FACILITIES (laboratories, equipment, infrastructure)
 *  ---------------------------------------------------------------------
 *  Each facility gets a card, a pop-up preview and a full page:
 *  facility.html?id=<id>
 *
 *  TEMPLATE (only id + title are required):
 *  {
 *    id: "clean-room",                         // unique, lowercase, no spaces
 *    title:    { en: "Clean room", el: "Καθαρός θάλαμος" },
 *    location: { en: "Physics building, ground floor", el: "Κτίριο Φυσικής, ισόγειο" },
 *    summary:  { en: "Short text for the card", el: "..." },
 *    description: { en: "<p>Full text, HTML allowed</p>", el: "<p>...</p>" },
 *    equipment: [ { en: "Item 1", el: "Εξοπλισμός 1" }, "Item 2" ],
 *    image:    "images/facilities/clean-room.jpg",
 *    gallery:  [ "images/facilities/clean-room-2.jpg" ],
 *    people:   ["member-id"],                  // contact persons (ids from data/members.js)
 *    research: ["instrumentation"],            // ids from data/research.js
 *    links:    [ { label: "...", url: "https://..." } ],
 *    order: 1,
 *    hidden: false
 *  },
 * ===================================================================== */
window.LAB = window.LAB || {};

LAB.facilities = [
];
