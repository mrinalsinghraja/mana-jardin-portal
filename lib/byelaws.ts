// Plain-language summary of the registered Mana Jardin byelaws.
// `page` is the page of private/mana-jardin-byelaws.pdf where the rule is written (21 pages).
// Rules of conduct are numbered i to xxix in the document; sections 5 to 51 are quoted by number.

export const BYELAWS_PAGES = 21;
export const BYELAWS_FILE = "private/mana-jardin-byelaws.pdf";

// A rule comes from the registered byelaws (`page` of the PDF) or from the Rule Book (`book`, the
// heading it sits under in MANA_JARDIN_RULE_BOOK.docx, which has no page numbers).
export type Rule = { title: string; text: string; page?: number; book?: string; gbm?: string; notice?: string };
export type SectionImage = { src: string; w: number; h: number; alt: string; caption: string };
export type Section = { id: string; title: string; blurb: string; image?: SectionImage; rules: Rule[] };
export type Glance = { big: string; small: string; page?: number; book?: string; gbm?: string; notice?: string };

export const NOTICE_LABEL = "Housekeeping notice, 2026";

/** Decisions of the June 2026 general body meetings; they apply to all residents. */
export const GBM_LABEL = "GBM 14 June and AGM 21 June 2026";

export const RULEBOOK_FILE = "MANA_JARDIN_RULE_BOOK.docx";
export const EVIDENCE_FILE = "private/rulebook-apnacomplex.jpg";

export const GLANCE: Glance[] = [
  { big: "5th", small: "Maintenance is due before the 5th of the first month of each quarter", page: 16 },
  { big: "10 days", small: "To repair a leak that damages a flat below", page: 17 },
  { big: "7 days", small: "For the President’s no-objection certificate on a sale", page: 5 },
  { big: "15 days", small: "Notice owners give before a tenant moves out", page: 18 },
  { big: "21 days", small: "Notice of every general body meeting", page: 7 },
  { big: "60%", small: "Of owners must approve any change to the byelaws", page: 20 },
  { big: "1–3 pm", small: "Silent Hours every day. Fine ₹200, then ₹500 for repeats", gbm: GBM_LABEL },
  { big: "1 Jul 2026", small: "Sink Fund late-payment penalty starts", gbm: GBM_LABEL },
  { big: "Tue & Sat", small: "Dry waste pick-up. Wet and reject waste go every day", notice: NOTICE_LABEL },
  { big: "9 am", small: "Bins out on collection mornings, never the night before", notice: NOTICE_LABEL },
  { big: "10pm–6am", small: "Quiet hours, every day of the week", book: "Noise levels" },
  { big: "11pm", small: "After this no delivery person is let inside the gate", book: "Delivery at main gate" },
];

export const SECTIONS: Section[] = [
  {
    id: "living",
    title: "Living together",
    blurb: "Everyday courtesy in the flats, corridors and gardens.",
    rules: [
      { title: "Keep noise down", text: "Take extreme care with musical instruments, radios, televisions and amplifiers so they do not disturb neighbours.", page: 17 },
      { title: "Pets stay out of the grounds for ablutions", text: "Pets must be taken outside the complex to relieve themselves, never inside it. Domestic animals must follow municipal rules.", page: 17 },
      { title: "No smoking or alcohol in common areas", text: "Smoking and drinking alcohol in the common areas of Mana Jardin is strictly prohibited.", page: 18 },
      { title: "No structural changes", text: "No resident may alter the structure of a property under any circumstances. It breaks BBMP norms and puts the building’s strength at risk.", page: 17 },
      { title: "Get written approval for external fittings", text: "Nothing external may be fixed or installed (electrical wiring, gadgets, AC outdoor units, grills) without the committee’s prior written approval.", page: 19 },
      { title: "Keep the façade tidy", text: "Do not dry clothes outside the balcony or hang them on balcony railings. Balcony enclosures must follow the designs approved by the association. Looking after landscaped balconies is the owner’s job.", page: 19 },
      { title: "Secure pots and plants", text: "Flower pots and objects on parapet walls must not risk falling on people or property. Pots in corridors and at doorsteps need proper protection so they do not stain the floor or block the way.", page: 17 },
      { title: "Keep lobbies and stairs clear", text: "Do not leave furniture, packages or any object in lobbies, vestibules, stairways, lift areas or other common or restricted areas.", page: 19 },
      { title: "Notices and posters", text: "No advertisement or poster on the building except as authorised. An allowed notice costs ₹100 per posting and stays on the notice board for 15 full days.", page: 17 },
      { title: "Play areas are for play", text: "Children’s play areas, gardens, lawns and walkways must not be used for a personal vegetable garden or for parking.", page: 18 },
      { title: "No illegal activity", text: "Members must not take part in illegal activities, including child labour, on the premises.", page: 19 },
      { title: "Allow emergency entry", text: "Owners must let the Apartment Supervisor or someone authorised by the committee into a flat in an emergency, whether or not the owner is there. Technicians doing repairs get access at a convenient time, and immediately in an emergency.", page: 15 },
      { title: "No smoking anywhere on the premises", text: "The Rule Book goes further than the byelaws: the whole of Mana Jardin, common areas and flats alike, is a strict no-smoking zone. Anyone who wants to smoke goes outside the entry and exit gates. Avoid smoking on balconies too, as they are open areas.", book: "Rules for smoking; Common areas" },
      { title: "No littering, from balconies too", text: "Mana Jardin is a strict no-litter zone. Do not throw hair, diapers, paper, cigarette butts or spoilt food out of utility areas or balconies. It lands in the flats below, the gardens and the walkways.", book: "No littering" },
      { title: "Be kind to the people who work here", text: "Mana Jardin is a workplace for many. Verbal abuse, angry outbursts, intimidation, threats and damage to property directed at household help or common staff are not acceptable.", book: "Assault / Harassment guidelines" },
    ],
  },
  {
    id: "quiet",
    title: "Silent hours, quiet hours and repair work",
    blurb: "When the building rests, and when drilling is allowed.",
    rules: [
      { title: "Silent Hours: 1 pm to 3 pm, every day", text: "Silent Hours are set from 1 pm to 3 pm, daily. A poll will be held to confirm this timing going forward. This is a decision of the June 2026 general body meetings and applies to all residents.", gbm: GBM_LABEL },
      { title: "Fine for breaking Silent Hours", text: "A resident found not following Silent Hours is fined ₹200 the first time and ₹500 for repeat offences. The fine is added to that flat’s maintenance bill. Paying the fine does not allow the work to continue: the resident is asked to stop the work immediately.", gbm: GBM_LABEL },
      { title: "Quiet hours: 10 pm to 6 am", text: "Residents and guests keep to quiet hours from 10 pm to 6 am, seven days a week. This includes loud music or sound from your flat or your vehicle.", book: "Noise levels" },
      { title: "Courtesy hours: all day", text: "Courtesy hours run 24 hours a day. A neighbour may ask you to bring the noise down at any time, and residents and guests are expected to respect the request.", book: "Noise levels" },
      { title: "Instruments", text: "No percussive or electronically amplified instruments on the premises, except at events the association schedules. Acoustic instruments are fine at a level that does not disturb anyone.", book: "Noise levels" },
      { title: "Drilling and hammering: 9 am to 6 pm, Monday to Saturday", text: "Repairs, drilling, hammering or carpentry that make loud noise are allowed only between 9 am and 6 pm, Monday to Saturday, and never during Silent Hours (1 pm to 3 pm every day).", book: "Timings for carrying out repairs", gbm: GBM_LABEL },
      { title: "Sundays", text: "Avoid major repair work on Sundays. A minor job of 5 to 10 minutes can go ahead if you post the time window in the owners’ and tenants’ WhatsApp group first, but not between 1 pm and 3 pm, when Silent Hours apply.", book: "Timings for carrying out repairs", gbm: GBM_LABEL },
    ],
  },
  {
    id: "gate",
    title: "Gate, visitors and deliveries",
    blurb: "How people, parcels and items get in and out.",
    rules: [
      { title: "Every visitor is registered", text: "Entry and exit of every visitor is registered at the gate with the guard on duty, and your flat is told through the MyGate app. Residents should download and update the app and register themselves.", book: "Entry and Exit of visitors" },
      { title: "Deliveries stop at 11 pm", text: "After 11 pm no delivery person is allowed inside the premises. If you receive a delivery, collect it from the main gate.", book: "Delivery at main gate" },
      { title: "Couriers and the guard", text: "Incoming couriers and delivery people are let in only after your flat confirms. If you are out you may authorise the guard to take a courier, and you then collect it from the guard room. Guards may not leave their post to deliver to flats.", book: "Delivery at main gate; Courier handling" },
      { title: "Colour-coded badges", text: "Vendors, delivery staff, cable staff and maids are given colour-coded badges and must show them clearly. If they do not, the association or any resident may object to their entry in future.", book: "Courier handling" },
      { title: "Vendors sign in and out", text: "Security records every person entering and leaving. A vendor such as the ironing person gets a pass and signs in and out. They may not bring another person along, except rarely when unwell and finishing work already taken, with the reason written in the entry book.", book: "Vendor / Delivery boys guidelines" },
      { title: "Post and letters", text: "Letters are collected by security, where the sender allows it, acknowledged with a seal and dropped into the letter boxes. Owners collect their own post.", book: "Courier handling" },
      { title: "Giving items to your help", text: "You decide what to give your help. List the items on a slip with your flat number and an authorised signature. The guard checks the slip at the gate and may call your extension to confirm. Without the slip, the guard may not let the items out.", book: "Rules to be followed while donating items to helps" },
      { title: "Children under 15", text: "Children below 15 are not allowed out of the main gate unsupervised, unless their parents have told the guards to let them.", book: "Exit rules for Jardin children" },
      { title: "Outside children", text: "Children from neighbouring campuses or from outside may not play inside Mana Jardin.", book: "General" },
      { title: "Gas cylinders", text: "Gas delivery staff are given a trolley, and security tells them to use it instead of rolling cylinders on the floor.", book: "General" },
      { title: "Lost and found", text: "Report anything lost or found to the guard room or the manager on duty. It is posted in the WhatsApp group and kept in the guard room or office for 2 weeks. Perishable items are kept for no more than a day.", book: "Lost and found procedure" },
    ],
  },
  {
    id: "dues",
    title: "Water, leaks and monthly dues",
    blurb: "What you pay, when, and what happens if a flat leaks.",
    rules: [
      { title: "Maintenance is paid quarterly in advance", text: "Monthly maintenance is fixed twice a year and paid by owners every quarter, whether the flat is occupied or rented out. It is due before the 5th of the first month of the quarter. Owners are ultimately responsible, even if a tenant lives there.", page: 16 },
      { title: "Water and STP are in the bill", text: "Maintenance includes water charges as recorded by the flat’s usage meter, and sewage treatment (STP) charges on 80% of the water used by that flat.", page: 16 },
      { title: "Late payment costs more", text: "A fixed penalty applies if payment is late, plus interest of 10% (simple interest, worked out every month) from the second month onwards.", page: 16 },
      { title: "Sink Fund: late payment penalty from 1 July 2026", text: "A penalty for paying the Sink Fund late applies from 1 July 2026. It follows the same penalty structure as the Maintenance Fund. This is a decision of the June 2026 general body meetings and applies to all residents.", gbm: GBM_LABEL },
      { title: "Long-unpaid dues can stop water", text: "If maintenance is unpaid for more than 3 months, the committee may stop the flat’s water supply and its use of common facilities until the arrears and penalty are paid in full.", page: 17 },
      { title: "Fix leaks within 10 days", text: "No leak may damage ceilings of flats below or the basement common area. A leak in your flat must be repaired within 10 days, and the owner pays 100% of the cost.", page: 17 },
      { title: "If a leak is not fixed", text: "The committee may stop water to the flat, carry out the repair itself and recover the proportionate cost from the flat’s owner.", page: 17 },
      { title: "Repairs inside your flat are yours", text: "The rules are guides and cannot cover everything. Every owner must promptly carry out maintenance and repair work inside their own unit.", page: 21 },
      { title: "Faults in your flat are paid by your flat", text: "The association pays for repairs to common areas from the common pool. Faults inside a flat, such as pipe leakage, waste-water problems or seepage, and balcony, plumbing, electrical or carpentry work, are paid by that flat. The opinion of an outside vendor on which flat is at fault is final.", book: "Common Areas/Amenities; General" },
      { title: "A broken water meter", text: "Getting a faulty water meter repaired is the owner’s job. Until it is repaired, the highest of the last three months’ readings is charged for each month the meter did not work.", book: "General" },
      { title: "Arrears take away your vote", text: "An owner in arrears on 31 March cannot vote in committee elections or stand for office.", page: 6 },
    ],
  },
  {
    id: "parking",
    title: "Parking and vehicles",
    blurb: "Where to park, and how to drive inside the complex.",
    rules: [
      { title: "Park only in earmarked places", text: "Vehicles may be parked only in the places earmarked for parking. Two-wheelers go only in their allotted space, and haphazard parking is not allowed.", page: 18 },
      { title: "Renting out your parking space", text: "Owners who rent or lease their garage space to another resident must tell the committee. The resident’s name, address and details are recorded in the association’s registers. Parking cannot be rented to anyone who is not a resident and member.", page: 18 },
      { title: "Slow down, go easy on the horn", text: "Drive slowly and do not use the horn indiscriminately. Make sure loud reverse horns and car security alarms do not disturb the peace.", page: 18 },
      { title: "Follow the entry and exit flow", text: "Follow the entry and exit rules. Moving against the direction of traffic is strictly prohibited.", page: 18 },
      { title: "Your slot, inside the yellow box", text: "Park only in the slot allotted to you, inside its yellow lines so nothing sticks out. The same goes for two-wheelers. Using someone else’s slot is fine only if you rent it or have agreed with them or the association, and both sides hold proof.", book: "Parking rules" },
      { title: "Visitor parking is for visitors", text: "The visitor lot near the main gate is small and only for visitors. Residents may not use it. If you have more vehicles than slots and could not lease one, the extra vehicle is parked outside the premises. Vendors’ vehicles also use visitor parking, or park outside when it is full.", book: "Parking rules; Entry/Exit/Parking" },
      { title: "Mana Jardin sticker", text: "Every four-wheeler carries a Mana Jardin sticker, so security can tell resident cars from visitors’.", book: "Parking rules" },
      { title: "Renting a slot from the association", text: "Ask the association if you want to rent a slot it holds. The committee decides the rent and who gets priority. Any space not allotted to a resident belongs to the association, and parking there is charged.", book: "Parking rules; General" },
      { title: "Go slow in the basement: 15 km/h", text: "Drive at 15 km/h in the parking area, especially near lifts where children may run out, and avoid continuous honking. Keep children from running or cycling in the parking, particularly near the lifts and ramps.", book: "Entry/Exit/Parking" },
      { title: "Keep driveways and lifts clear", text: "No vehicle goes beyond the start of the entry ramp, and none parks on a driveway, including the entry and exit path. Do not park a two-wheeler where it blocks the lifts. Vehicle repairs in the parking area are allowed only if the vehicle has completely broken down.", book: "Entry/Exit/Parking" },
      { title: "Cab drop-offs", text: "If a cab comes inside the gate to drop someone, ask the driver to pull to the side so residents’ vehicles can pass. Do not stop at the entry for long talks with security.", book: "Entry/Exit/Parking" },
    ],
  },
  {
    id: "lifts",
    title: "Lifts, moving in and moving out",
    blurb: "Protecting the lifts and settling accounts before you leave.",
    rules: [
      { title: "No heavy or unwieldy items in lifts", text: "Heavy and unwieldy items should not be carried through the lifts.", page: 18 },
      { title: "Shifting house", text: "Lifts must not be used to move furniture or heavy equipment when moving permanently in or out. ₹5,000 is charged to anyone who uses the lifts for shifting household items, and any lift repair caused by it is charged to them too.", page: 19 },
      { title: "Clearance certificate before you move out", text: "Anyone leaving permanently must pay all dues to the association and get a clearance certificate from the Secretary or Apartment Supervisor before vacating. Move-in and move-out charges are levied.", page: 19 },
      { title: "Lift manners", text: "Let people out before you get in, mind the step, and do not overload the lift. Wait for the next one if it is full. Hold the door with the open button, never with an object or your body. Call the lift only if you will use it. Keep the lift fan off as you reach your floor, and keep liquids and rubbish off the floor.", book: "Lifts" },
      { title: "If the lift stops", text: "Stay calm, press the alarm button and wait for help. There is plenty of air inside. Never climb out of a stalled lift or try to leave it before it has stopped normally. Do not use lifts in a fire or other emergency.", book: "Lifts" },
      { title: "Children and lifts", text: "Children should take the lifts only with an adult. Teach children and guests the lift do’s and don’ts, and not to panic if the lift stops. Scribbling on lift walls is prohibited, and the association will act against whoever is proven to do it.", book: "Lifts" },
    ],
  },
  {
    id: "letting",
    title: "Owners, tenants and household help",
    blurb: "For owners who let their flat, and for everyone who employs help.",
    rules: [
      { title: "Flats are for residential use only", text: "Apartments are for residential use. They must not be rented out as paying-guest accommodation or company guest houses, or used for any form of business.", page: 17 },
      { title: "Tell the association before letting", text: "Owners who sublet must inform the Secretary or Apartment Supervisor in advance, with the tenant’s details and a copy of the lease agreement. The committee has discretion to reject a tenant.", page: 18 },
      { title: "Give 15 days’ notice when a tenant leaves", text: "Owners must tell the Apartment Supervisor or Secretary at least 15 days before a tenant vacates, so any dues can be collected. If they do not, the owner is liable for the dues.", page: 18 },
      { title: "Owners answer for their tenants", text: "Owners who let out their property are solely responsible for their tenants’ conduct. The association is not responsible for any act or omission of a tenant.", page: 18 },
      { title: "Register maids and drivers", text: "Maids and drivers must go through the registration process at Mana Jardin and follow local government guidelines. The owner makes sure this is done and submits the proof to the association.", page: 19 },
      { title: "Security and housekeeping staff", text: "Security staff and sweepers must not be sent on private jobs or errands. They must do the duties the committee assigns.", page: 19 },
      { title: "Housekeeping staff as maids", text: "Housekeeping employees may not work as maids during their working hours. If an owner uses one before or after those hours, they should tell the association.", book: "General" },
      { title: "Resale: NOC and no-dues certificate", text: "An owner who is selling must take a No Objection Certificate and a No Dues Certificate before moving out. Owners also tell the association in advance when new tenants move in or old ones move out.", book: "General" },
      { title: "No commercial use", text: "Neither the amenities nor any flat may be used for commercial gain by a resident. Outside vendors who run classes in the amenities are charged, at rates the association decides.", book: "General" },
      { title: "Posters: two documents, one rule", text: "The Rule Book says a poster needs the association’s approval and costs ₹200 for up to 10 A4 pamphlets for one week, stuck up by the owner and never inside lifts. The byelaws say ₹100 per posting for 15 days. The Rule Book says that where the two disagree, the byelaws prevail.", book: "General", page: 17 },
    ],
  },
  {
    id: "shared",
    title: "Shared facilities and waste",
    blurb: "The pool, clubhouse, gym and the bins.",
    rules: [
      { title: "Facilities are for residents", text: "The swimming pool, indoor games, clubhouse, gym and yoga room are for exclusive use by Mana Jardin residents. Users pay the fees the association fixes.", page: 19 },
      { title: "The pool is at your own risk", text: "Using the swimming pool is at the user’s personal risk. The association does not provide lifeguards, coaches or guides at the pool or other recreation facilities.", page: 19 },
      { title: "Private functions at the clubhouse", text: "Members and their families may use the clubhouse for private functions, without naked fire.", page: 18 },
      { title: "No business use of common areas", text: "Residents may not use common areas for commercial purposes where they earn income from the use. Timings and usage charges must be followed strictly.", page: 19 },
      { title: "Segregate your waste", text: "Segregate waste at home and keep it outside at the designated times in the buckets or bags provided. Only segregated waste is collected from the doorstep. Any monthly charge is collected with maintenance.", page: 18 },
    ],
  },
  {
    id: "waste",
    title: "Garbage: types and pick-up days",
    blurb: "Segregation is mandatory. Here is what goes where, and when it is collected.",
    image: { src: "/photos/waste-segregation.jpg", w: 597, h: 799, alt: "Waste Segregation Guidelines pamphlet: organic waste in the green bin, dry waste in a reusable bag, reject waste in the red bin, with examples of each", caption: "BBMP’s Waste Segregation Guidelines pamphlet (2 Bin 1 Bag), last updated May 2020. Tap to enlarge." },
    rules: [
      { title: "Segregation is mandatory", text: "Every household sorts its garbage into three: wet (organic) waste, dry waste and reject waste. The BBMP pamphlet says segregation at source is mandatory and non-compliance will be penalised. Unsegregated waste is not picked up.", notice: NOTICE_LABEL, page: 18 },
      { title: "Pick-up days", text: "Wet waste and reject waste are collected every day. Dry waste is collected only on Tuesdays and Saturdays.", notice: NOTICE_LABEL },
      { title: "Bins out at 9 am, never the night before", text: "On collection days keep your bins outside for the housekeeping staff, who pick up around 9:00 am. Never put them out the previous night: it attracts rats. Take the empty bins back in as soon as they have been emptied.", notice: NOTICE_LABEL, book: "Waste Management" },
      { title: "Wet (organic) waste", text: "Kitchen waste such as vegetable and fruit peels, leftovers in small amounts, egg shells, bones, tea bags and coffee grounds, plus soiled tissue paper. Fallen leaves, twigs and puja flowers are fine in small quantity; hand over excess garden waste separately. Tender coconut and areca plates are handed over separately.", notice: NOTICE_LABEL },
      { title: "Dry waste", text: "Clean, dry plastic (covers, bottles, boxes, cups, wrappers, milk and curd packets), paper and cardboard, metal cans and foil containers, and glass (unbroken bottles; handle with care). Cloth, rubber, old mops, cosmetics, ceramics and wooden chips are dry waste too.", notice: NOTICE_LABEL },
      { title: "Reject waste", text: "Sanitary waste: masks, gloves, diapers, sanitary napkins, bandages, used tissues, medicines, swept dust, soiled paper and hair. Wrap sanitary items in newspaper. Sharps such as razor blades and syringes go in small quantities, also wrapped in newspaper.", notice: NOTICE_LABEL },
      { title: "Hand these over separately", text: "E-waste (batteries, CDs and tapes, thermometers, battery or electricity-operated toys, bulbs, tube lights and CFLs, handled with care) and construction debris (rubble, paint, cement powder, bricks, broken glass, flower pots) are not put in the daily bins. Large quantities of construction debris are not picked up by the BBMP service provider.", notice: NOTICE_LABEL },
      { title: "No bin liners", text: "The pamphlet bans bin liners of every kind, plastic, biodegradable, compostable or oxo-biodegradable, for wet and reject waste. For dry waste, use only reusable bags. Single-use plastic cups and plates are banned under Karnataka’s plastic ban notification of 2016.", notice: NOTICE_LABEL },
    ],
  },
  {
    id: "pool",
    title: "Swimming pool",
    blurb: "Hours, dress and safety, from the Rule Book.",
    rules: [
      { title: "Pool hours: 7 am to 10 pm", text: "The pool can be used every day from 7 am to 10 pm. It is cleaned and maintained from Monday to Friday between 10 am and 11 am, and nobody may use it then.", book: "Swimming Pool Guidelines" },
      { title: "Pool motor timings", text: "On weekdays (Monday to Friday) the pool motor is restricted to save power: it does not run from 12 pm to 5 pm or after 8 pm. It runs only when there is mains power, never on DG backup. Ask security to switch it off if nobody is in the pool.", book: "Swimming Pool Guidelines" },
      { title: "Dress and hygiene", text: "Wear proper swimwear with a cap. T-shirts and vests are not allowed in the water. Shower before you get in, and use the lavatory near the pool if you need to.", book: "Swimming Pool Guidelines" },
      { title: "What is not allowed in the pool area", text: "Alcohol or drugs, spitting or blowing your nose in the water, diving, glass items in the pool or on the deck, running along the edge, animals, and taking pebbles out of the pool area.", book: "Swimming Pool Guidelines" },
      { title: "No lifeguard: swim at your own risk", text: "There is no lifeguard. Everyone uses the pool at their own risk, and neither the association nor other residents are responsible for injuries or mishaps. Children must not use the pool without an adult, and learners should have someone with them.", book: "Swimming Pool Guidelines" },
      { title: "Who can swim", text: "Only residents and their guests; outsiders are not allowed, and the association may refuse entry to anyone. Stay out of the water with a skin, eye, ear or nasal infection, and avoid swimming in the rain because of lightning.", book: "Swimming Pool Guidelines" },
    ],
  },
  {
    id: "fitness",
    title: "Gym and yoga room",
    blurb: "Timings and etiquette for the gym and the yoga room.",
    rules: [
      { title: "Gym hours", text: "The gym is open seven days a week, 6 am to 12 noon and 4 pm to 10 pm.", book: "Jardin Gym Rules" },
      { title: "Leave it as you found it", text: "Switch off machines, lights and fans after use. Put weights back on their racks. Switch the AC off when you leave, unless others are still using the gym. Carry a towel and wipe away sweat, and bring your own water bottle.", book: "Jardin Gym Rules" },
      { title: "Courtesy in the gym", text: "Keep noise down, especially early in the morning because flats are close. Do not hold long conversations: step outside for calls. Do not come if you are sick with flu or a cold. Follow an appropriate dress code.", book: "Jardin Gym Rules" },
      { title: "Access and safety", text: "Swipe in every time you enter, even if the door is open. Personal trainers go through the gate security like any visitor. Children may not come along during a workout or use the equipment. The association is not responsible for accidents.", book: "Jardin Gym Rules" },
      { title: "Damage and faults", text: "Anyone who damages gym equipment must replace it with new equipment of the same kind and brand. If a machine is out of order, tell the maintenance manager straight away through ApnaComplex.", book: "Jardin Gym Rules" },
      { title: "Yoga room", text: "The yoga room is for yoga only; any other use needs prior notice to the association. Bring your own mat. Switch the lights off when you leave and hand the key back to security. Damage is charged as per actuals to the person responsible.", book: "Yoga Room" },
    ],
  },
  {
    id: "clubhouse",
    title: "Clubhouse, courts and play areas",
    blurb: "Booking, cancellation charges and how to use the play areas.",
    rules: [
      { title: "Booking the clubhouse", text: "Book in advance and pay the booking amount; reservations are first come, first served. The standard package is 6 hours, and anything beyond it is charged extra. Slots are 9 am to 3 pm and 5 pm to 11 pm. The charges include air-conditioning.", book: "Club House" },
      { title: "Cancellation charges", text: "No charge if you cancel 30 days or more before the event. 20% of the booking amount between 30 and 10 days before, 40% between 10 and 3 days, and 75% between 3 days and 1 day. If the event does not happen and you did not cancel, there is no refund.", book: "Club House" },
      { title: "Rules inside the clubhouse", text: "No loud speakers. No liquor, as the byelaws also prohibit alcohol in common areas. No cooking without the association’s prior permission, and none near the electrical room, where oil, gas cylinders, stoves and other combustibles must not be kept. No cello tape on walls or ceilings. Staff and outside guests use only the guest washrooms, and every outside guest signs the guest book.", book: "Rules for Jardin’s Club house; Club House" },
      { title: "You booked it, you answer for it", text: "The resident who books is responsible for outside vendors following the rules, and for keeping the clubhouse and its surroundings clean, especially near the pool. Damage and repairs are charged at actuals.", book: "Club House" },
      { title: "Other common areas are not for parties", text: "Apart from the clubhouse, common areas may not be used for personal functions or events.", book: "Common Areas/Amenities" },
      { title: "Play area hours: 7 am to 11 pm", text: "The badminton courts, cricket pitch and basketball court are open every day from 7 am to 11 pm. Wear proper sporting gear, and let people waiting for their turn have one. Damage to boards, nets or lights is charged at actuals.", book: "Play Area" },
      { title: "Parents are responsible for children at play", text: "Children’s safety in the play areas and everywhere else is the responsibility of residents and parents, not the association. Teach children and guests to be careful when picking a ball or shuttle out of the bushes. Hand any item you find to security, who log it in the lost and found tracker.", book: "Play Area" },
    ],
  },
  {
    id: "garden",
    title: "Gardens, pets, balconies and terrace",
    blurb: "Looking after the greenery and the shared look of the blocks.",
    rules: [
      { title: "Pets on a leash", text: "Keep pets on a leash in common areas. Clean up after your pet if it fouls a common area, and train it so it does not trouble neighbours. Negligent owners can be fined if their pet causes trouble.", book: "Jardin Pet Rules" },
      { title: "Do not pluck from the garden", text: "Do not pluck flowers, leaves or fruit from the common garden, and teach children and guests the same. If you would like ripe fruit, or leaves of a plant for medicinal use, ask the association on ApnaComplex.", book: "Rules for Jardin’s Common Garden; Landscape/Walking Path" },
      { title: "Planting and damage", text: "Do not plant your own sapling in the common garden without the association’s approval. Damage to plants, trees, garden lighting, sprinklers or other property is charged at actuals, and the association may fine the person responsible.", book: "Rules for Jardin’s Common Garden; Landscape/Walking Path" },
      { title: "Corridors and walkways", text: "Nothing goes in the corridor: no pots, shoe racks, articles or equipment. Avoid walking on the garden and lawns. Clean liquid spills on the floor straight away, and watch children and older people while housekeeping is mopping, because the floor is slippery.", book: "Landscape/Walking Path" },
      { title: "Utility area and balcony pots", text: "Do not hang wet clothes where water drips onto the utility or balcony of the flat below. Water plants so it does not run down the wall. Place pots so they cannot fall, and teach children not to push pots on the porticos.", book: "Utility" },
      { title: "Grills, AC and balcony enclosures", text: "No outside structural changes. Tell the association in advance about any grill work or AC installation, and use the approved design for balcony grills and glass enclosures so the façade stays uniform.", book: "Structural Aberrations" },
      { title: "The terrace is closed", text: "Access to the terrace is strictly prohibited, and it may not be used for parties, drying clothes or anything else. If you must go up, sign the register with security and leave children behind. Cable TV staff go up only under security supervision. Keys stay with security.", book: "Terrace" },
      { title: "Beehives", text: "The association removes beehives in common areas: raise a ticket on ApnaComplex. Inside your own unit, the resident arranges it. Ask the association which time window to use, with the safety of children and neighbours in mind.", book: "Bee-Hive removal" },
    ],
  },
  {
    id: "power",
    title: "Power backup and the electrical room",
    blurb: "What the generator covers, as written in the Rule Book.",
    rules: [
      { title: "1 kVA backup per flat", text: "Each flat gets a maximum of 1 kVA of backup power.", book: "Power & DG back up" },
      { title: "Backup hours", text: "Monday to Friday backup runs from 6 pm to 10 am, and on Saturday and Sunday it runs 24 hours. All of this is subject to there being no technical or logistical problem with the equipment.", book: "Power & DG back up" },
      { title: "When backup is limited", text: "If BESCOM power is off for more than 6 hours in a day, DG backup is limited, and residents are told by common email or message. There is no DG backup during low voltage. The DG may be started between 10 am and 6 pm only in an emergency, with notice to the association.", book: "Power & DG back up" },
      { title: "Help the generator last", text: "While running on backup, avoid unnecessary lights and fans in your flat, avoid using the lifts, and switch off extra lights in the common area near your flat.", book: "Power & DG back up" },
      { title: "Electrical control room", text: "Nobody enters without telling security and signing the register. Any work in the room for your flat needs the association’s prior notice.", book: "Power & DG back up" },
    ],
  },
  {
    id: "safety",
    title: "Complaints, emergencies and safety",
    blurb: "Who to tell, and what to do when something goes wrong.",
    rules: [
      { title: "Raise a ticket first", text: "For any issue, raise a ticket on ApnaComplex describing it. The association team elected for the year looks into it. For something immediate, contact the maintenance manager, who deals with it personally and escalates to the association if needed.", book: "Contacts" },
      { title: "In a fire", text: "Call the Fire Department (101) and an ambulance (102). Alert your family and move them to the fire exit. Do not use the lift. Feel a door for heat before you open it. In smoke, stay low and keep a hand on the wall. If you are trapped, block door gaps with wet towels or cloth.", book: "Emergency procedures" },
      { title: "Extinguishers and clothes on fire", text: "Use the nearest extinguisher only if you know what caused the fire, because different fires need different extinguishers. If the fire is big and spreading, go to the safe assembly point outside and wait for the Fire Department. If your clothes catch fire, do not run: drop to the ground and roll.", book: "Emergency procedures" },
      { title: "Helpline numbers", text: "Police 100. Fire 101. Ambulance 102. Medical helpline 108. Women’s helpline 181. Child helpline 1098. AIDS helpline 1097. Railway helpline 1512.", book: "Emergency procedures" },
      { title: "CCTV at the gates", text: "The Rule Book notes that Karnataka’s Public Safety (Measures) Enforcement Act 2014 requires cameras at the entry and exit gates of apartment communities with more than 100 residents, and says the 2018-19 association installed them. Every newly elected team is to keep it up.", book: "CCTV" },
    ],
  },
  {
    id: "rights",
    title: "Your rights as a member",
    blurb: "How the association is run, and what every owner may ask to see.",
    rules: [
      { title: "A new owner joins the association", text: "A buyer, donee or heir becomes a member of the association. On a sale, the buyer first pays the membership fee after the President issues a no-objection certificate (NOC). Normally the NOC is given within 7 days, but it can be withheld if the seller has dues, or if the property goes to a business or religious organisation.", page: 5 },
      { title: "One yearly general meeting", text: "An annual general body meeting is held within three months of the end of each financial year (1 April to 31 March). Owners elect a committee of up to 12 members there, and the agenda goes to every owner.", page: 6 },
      { title: "21 days’ notice of meetings", text: "The Secretary must send notice, with the purpose, time and place, to each owner at least 21 clear days before any annual or extraordinary general meeting, by post, courier, email or hand.", page: 7 },
      { title: "Owners can call a special meeting", text: "A petition signed by a majority of owners makes the President call an extraordinary general meeting. The committee fixes the date within 7 days of receiving it, and the meeting is held within 40 days.", page: 7 },
      { title: "The general body decides", text: "The general body is supreme and its decisions bind all members. It alone considers the annual accounts, the appointment of auditors and the next year’s budget.", page: 8 },
      { title: "See the accounts", text: "Accounts are drawn up for each year ending 31 March, audited and published within 3 months. The audited statements are open to any owner during office hours, and a copy of the financial statements and auditor’s report is kept in a conspicuous place in the office.", page: 8 },
      { title: "Inspect books and records", text: "Any member may inspect, free of cost, the books, registers, documents and minutes of the association, and get copies on paying the fee the committee sets.", page: 20 },
      { title: "Committee terms", text: "The committee serves for one year. Members may be re-elected, but nobody may hold the same post for a third term in a row.", page: 9 },
      { title: "Spending limits", text: "Beyond the regular expenditure approved by the general body, a single purchase of up to ₹50,000 needs a majority of the committee, with normal tendering. Higher-value purchases may go to a separate ad-hoc purchase committee, and all such purchases are reported to the next general body meeting.", page: 10 },
      { title: "Bank account and cash", text: "The bank account is operated under the joint signatures of any two of the President, Secretary and Treasurer. The Secretary or Treasurer may hold petty cash of no more than ₹10,000 each.", page: 15 },
      { title: "Changing the byelaws", text: "The byelaws can be amended only with the approval of owners representing at least 60% of the total. The rules are enforced by the committee, and the general body may set penalties for breaches.", page: 20 },
    ],
  },
];

export const ALL_RULES = SECTIONS.flatMap((s) => s.rules);
