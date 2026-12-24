(function () {
  'use strict';

  var EN = {
    'reserve': 'Book a Table',
    'pda.popup_more': 'Learn More',
    'nyeh.label': 'New Year&rsquo;s Eve · December 31',
    'nyeh.h2': 'Step into 2027.<br>Sem Vergonha.',
    'nyeh.p': 'From the welcome drink to dessert, our kitchen has prepared a menu just for this night with that Sem Vergonha touch you already know.',
    'pda26.eyebrow': 'December 31 · Nazaré',
    'pda26.title': 'New Year&rsquo;s<br><em>Eve</em>',
    'pda26.lead': 'Say goodbye to 2026 at the table, with the Nazaré sea ahead and a menu created just for the last night of the year.',
    'pda26.book': 'Book via WhatsApp',
    'pda26.see_menu': 'See Menu',
    'pda26.about_label': 'The Last Night of the Year',
    'pda26.about_h2': 'Step into 2027.<br>Sem Vergonha.',
    'pda26.about_p1': 'From the welcome drink to dessert, our kitchen has prepared a menu just for this night with that Sem Vergonha touch you already know.',
    'pda26.about_p2': 'Book your table and leave the rest to us.',
    'pda26.menu_eyebrow': 'New Year&rsquo;s Eve · 2026',
    'pda26.m1': 'Welcome Drink',
    'pda26.m2': 'Signature Oyster',
    'pda26.m3': 'Brioche Bread · Violet<br>Algarve Shrimp',
    'pda26.m4': 'Beef Tongue Skewer · Tonnato Sauce<br>Mustard Seeds',
    'pda26.m5': 'Flame-Seared Mackerel · Dashi<br>Lime Koshu',
    'pda26.m6': 'Carabineiro Prawn · Pevide Pasta<br>Bulhão Pato Sauce',
    'pda26.m7': 'Beef Short Rib<br>Jerusalem Artichoke Purée<br>Seasonal Mushrooms<br>Sweetheart Cabbage',
    'pda26.m8': 'The Last Maria',
    'pda26.per_person': 'per person',
    'pda26.no_drinks': 'Drinks not included.',
    'pda26.cta_eyebrow': 'Reservations',
    'pda26.cta_h2': 'Save your table<br>for New Year&rsquo;s Eve.',
    'pda26.call': 'Call',
    'nav.contacts': 'CONTACTS',
    'mob.phone_note': 'Call to national mobile network',
    'footer.hours': 'Hours',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow us',
    'footer.complaints': 'Complaints Book',
    'footer.complaints_note': 'Livro de Reclama\u00e7\u00f5es',
    'hours.weekdays': 'Sun to Thu <i class="hr-dot">●</i> 12h30 - 00h00',
    'hours.weekend': 'Fri & Sat <i class="hr-dot">●</i> 12h30 - 02h00',
    'hours.both': 'Sun to Thu <i class="hr-dot">●</i> 12h30 - 00h00<br>Fri & Sat <i class="hr-dot">●</i> 12h30 - 02h00',
    'hours.mob': 'Sun to Thu <i class="hr-dot">●</i> 12h30 - 00h00 · Fri & Sat <i class="hr-dot">●</i> 12h30 - 02h00',
    'footer.rights': '&copy; 2026 Sem Vergonha. All rights reserved.',
    'footer.tagline': 'Restaurant & Cocktail Bar',
    'footer.cookies': 'Cookie Policy',
    'footer.phone_note': '(Call to national mobile network)',

    'hero.sub': 'Restaurant & Cocktail Bar',
    'hero.menu': 'Menu',
    'intro.label': 'From Day to Night',
    'intro.h2': 'To Eat.<br>To Drink.<br>To Stay.',
    'intro.p1': 'Some come for lunch and stay for coffee. Some drop by for a cocktail and end up ordering from the menu. Some book dinner and lose track of time.',
    'intro.p2': 'At Sem Vergonha there\'s no right way to be. There\'s a table, a bar, the sea ahead and time to enjoy.',
    'intro.badge1': 'Sharing kitchen',
    'intro.badge2': 'Signature cocktails',
    'cards.label': 'Discover',
    'cards.h2': 'Our universe.',
    'cards.p': 'Explore what Sem Vergonha has to offer.',
    'cards.food_h3': 'Here, every dish tells a story.',
    'cards.contacts_h3': 'Come visit us.',
    'info.hours': 'Hours',
    'info.opening': 'Opening',
    'info.july': 'July 2026',

    'fd.hero_h1': 'At the table or the bar.<br>Any hour.',
    'fd.hero_p': 'Signature dishes, sharing plates and cocktails for every moment of the day.',
    'fd.tab_comida': 'Food',
    'fd.sidebar_couvert': 'Couvert',
    'fd.sidebar_entradas': 'Starters',
    'fd.sidebar_pratos': 'Mains',
    'fd.sidebar_sides': 'Sides',
    'fd.sidebar_sobremesas': 'Desserts',
    'fd.cat_couvert': 'Couvert',
    'fd.cat_entradas': 'Starters',
    'fd.cat_pratos': 'Mains',
    'fd.cat_sides': 'Sides',
    'fd.cat_classicos': 'Classic Cocktails',
    'fd.sidebar_classicos': 'Classics',

    'fd.ck_ct_d': 'Bombay Sapphire · Coriander · Lime',
    'fd.ck_rf_d': 'Grey Goose L\'Orange · Triple Sec · Lime · Raspberry · Egg White',
    'fd.ck_bv_d': 'Bacardí · Giffard · Vanilla · Passion Fruit · Lime · Sugar Syrup · Sparkling Foam',
    'fd.ck_ml_d': 'Patrón Silver · Limoncello · Chilli · Mango · Lime · Agave',
    'fd.ck_mm_d': 'Grey Goose · Ginger Beer · Lime · Ginger Foam',
    'fd.ck_im_d': 'Grey Goose · Green Apple · Lime · Sugar Syrup · Mint',
    'fd.ck_sh_d': 'The Foxtale 0% · Ginger Beer · Passion Fruit · Lime · Ginger Foam',

    'fd.couvert1': 'Bread · Chef\'s Butter',

    'fd.e1': 'Tuna Tostada',
    'fd.e1d': 'Avocado · Kimchi',
    'fd.e2': 'Signature Oyster <em>2 pcs</em>',
    'fd.e3': 'Classic Oyster <em>2 pcs</em>',
    'fd.e4': 'Oxtail Croquette <em>2 pcs</em>',
    'fd.e4d': 'Confit Garlic Mayo · Mustard Pickle',
    'fd.e5': 'Beef Tartare',
    'fd.e5d': 'Toasted Brioche · Cured Egg Yolk',
    'fd.e6': 'Piri-Piri Chicken Skewers <em>2 pcs</em>',
    'fd.e6d': 'Fermented Chilli · Preserved Lemon · Confit Garlic',
    'fd.e7': 'Oyster Mushroom Skewer <em>2 pcs</em>',
    'fd.e7d': 'Gochujang · Preserved Lemon',

    'fd.p1': 'Seared Tuna',
    'fd.p9': 'Charcoal-Grilled Cabbage',
    'fd.p9d': 'Baba Ganoush · Ajo Blanco',
    'fd.p10': 'Algarve Shrimp Orzotto',
    'fd.p10d': 'Orzo Pasta · Bisque',
    'fd.p11': 'Charcoal-Grilled Pork Kofta',
    'fd.p11d': 'Green Curry · Coconut Milk · Preserved Lemon',
    'fd.p12': 'Oven-Baked Rice',
    'fd.p12d': 'Beef Short Rib · Portuguese Sausages · Smoked Pork Belly',
    'fd.p13': 'Charcoal-Grilled Fish of the Day',
    'fd.p13d': 'Xerém · Bulhão Pato Sauce',
    'fd.p7': 'Grilled Steak',
    'fd.p7d': 'Beef Jus',
    'fd.p8d': 'Brioche · Shrimp · Confit Garlic · Togarashi',

    'fd.si1': 'Double-Fried Potatoes',
    'fd.si1d': 'Confit Garlic Mayo · Parmesan',
    'fd.si2': 'Fried Rice',
    'fd.si3': 'Lettuce Heart',
    'fd.si3d': 'Citrus · Mixed Nuts · Tahini',

    'fd.de1': 'French Toast',
    'fd.de1d': 'Custard · Lemon Ice Cream',
    'fd.de2': 'Chocolate Cookie',
    'fd.de2d': 'Coffee · Hazelnut · Mascarpone',
    'fd.de3d': 'Lemon Curd · Meringue',

    'fd.b_luso1': 'Luso Water <em>1L</em>',
    'fd.b_luso2': 'Luso Water <em>50cl</em>',
    'fd.b_luso3': 'Luso Water Takeaway <em>50cl</em>',
    'fd.b_castello': 'Castello Sparkling Water <em>25cl</em>',
    'fd.b_pedras1': 'Pedras Sparkling Water <em>25cl</em>',
    'fd.b_pedras2': 'Pedras Lemon Sparkling Water <em>25cl</em>',
    'fd.b_sanpe1': 'San Pellegrino Sparkling Water <em>50.5cl</em>',
    'fd.b_sanpe2': 'San Pellegrino Sparkling Water <em>75cl</em>',
    'fd.b_icetea_d': 'Mango · Peach · Lemon',
    'fd.b_tonica': 'Tonic Water',
    'fd.b_icetea': 'Iced Tea <em>33cl</em>',
    'fd.b_limonada': 'Lemonade',
    'fd.b_sumo': 'Fresh Orange Juice',
    'fd.b_cafe': 'Espresso',
    'fd.b_descaf': 'Decaf',
    'fd.b_cafeduplo': 'Double Espresso',
    'fd.b_cha': 'Tea / Infusion',
    'fd.b_cha_d': 'Lemon Balm · Chamomile · Green Tea · Black Tea · Linden Blossom · Mint · Ginger · Apple & Cinnamon',
    'fd.b_dw12': 'Dewar\'s 12 Years',
    'fd.b_dw15': 'Dewar\'s 15 Years',
    'fd.b_bac8': 'Bacardí 8 Years',
    'fd.b_bandida': 'Bandida do Pomar Cider <em>40cl</em>',
    'fd.b_amendoa': 'Bitter Almond',

    'fd.cat_sobremesas': 'Desserts',
    'fd.cat_aguas': 'Water',
    'fd.cat_refri': 'Soft Drinks',
    'fd.cat_cafe': 'Coffee & Tea',
    'fd.cat_cerveja': 'Beer / Cider',
    'fd.cat_sangria': 'Sangria',
    'fd.cat_licor': 'Aperitif / Liqueur',
    'fd.cat_brandy': 'Brandy / Aguardente',
    'fd.allergen_title': 'Allergens',
    'fd.a1': 'Gluten',
    'fd.a2': 'Crustaceans',
    'fd.a3': 'Eggs',
    'fd.a4': 'Fish',
    'fd.a5': 'Peanuts',
    'fd.a6': 'Soy',
    'fd.a7': 'Dairy',
    'fd.a8': 'Tree nuts',
    'fd.a9': 'Celery',
    'fd.a10': 'Mustard',
    'fd.a11': 'Sesame',
    'fd.a12': 'Sulphites',
    'fd.a13': 'Lupin',
    'fd.a14': 'Molluscs',
    'fd.note1': 'If you have any food allergy or intolerance, please inform our staff. We will be happy to provide detailed information about the allergens present in our dishes.',
    'fd.note2': 'No dish, food product or beverage, including the couvert, may be charged unless it has been requested by the customer or consumed or otherwise rendered unusable by them.',
    'fd.note2_ck': 'No dish, food product or beverage, including the couvert, may be charged unless it has been requested by the customer or consumed or otherwise rendered unusable by them.',
    'fd.note1_ck': 'If you suffer from any food intolerance or food allergy please inform our staff.',
    'fd.sidebar_aguas': 'Water',
    'fd.sidebar_refri': 'Soft Drinks',
    'fd.sidebar_cafe': 'Coffee & Tea',
    'fd.sidebar_cerveja': 'Beer',
    'fd.sidebar_sangria': 'Sangria',
    'fd.sidebar_gin': 'Gin',
    'fd.sidebar_vodka': 'Vodka',
    'fd.sidebar_whiskey': 'Whiskey',
    'fd.sidebar_rum': 'Rum & Tequila',
    'fd.sidebar_licor': 'Liqueurs',
    'fd.sidebar_brandy': 'Brandy',
    'fd.sidebar_shots': 'Shots',

    'ck.banner_title': 'Cookies',
    'ck.banner_text': 'We use cookies to improve your experience and analyse website traffic. <a href="cookies/">Learn more</a>',
    'ck.accept': 'Accept',
    'ck.reject': 'Reject',

    'footer.privacy': 'Privacy',
    'footer.cookies_short': 'Cookies',















    'pp.title': 'Privacy Policy',
    'pp.updated': 'Last updated: 28 September 2026',
    'pp.intro': 'This policy applies to the Sem Vergonha website and to the services made available through it.',
    'pp.toc': 'On this page',
    'pp.toc1': 'Controller',
    'pp.toc2': 'Data and purposes',
    'pp.toc3': 'Providers and recipients',
    'pp.toc4': 'Retention',
    'pp.toc5': 'Rights',
    'pp.toc6': 'Cookies',

    'pp.h1': 'Controller',
    'pp.p1': '<strong>Palato Elegante \u2014 Restaura\u00e7\u00e3o e Bebidas, Lda.</strong>, tax no. 519303849, with registered office at Rua Artur Feliciano, Edif\u00edcio Camar\u00e3o, Loja 11, 2450-027 Famalic\u00e3o, Nazar\u00e9, is the controller of personal data. For privacy matters, contact <a href="mailto:hey@semvergonharestaurant.com">hey@semvergonharestaurant.com</a>.',

    'pp.h2': 'Data and purposes',
    'pp.p2': 'We process identification and contact data, information on bookings, sign-ups, orders and invoicing, content you send us, and technical website usage data, depending on the service used:',
    'pp.f1': '<strong>Bookings, purchases and events:</strong> to manage requests, waiting lists, bookings, payments and orders and to send the necessary communications, on the basis of pre-contractual steps or performance of the contract.',
    'pp.f2': '<strong>Invoicing:</strong> to comply with legal obligations.',
    'pp.f3': '<strong>Contacts and reviews:</strong> to respond and improve the service, on the basis of our legitimate interest in providing support and monitoring customer satisfaction.',
    'pp.f4': '<strong>Promotions and news:</strong> to send communications through the authorised channels, subject to optional consent, which you may withdraw at any time.',
    'pp.f5': '<strong>Website operation and security:</strong> on the basis of our legitimate interest in providing and protecting the service. Statistics through non-essential cookies depend on consent.',
    'pp.p2b': 'Mandatory fields are identified in the forms. Without the necessary data, we may not be able to handle the request. Refusing promotional communications does not prevent bookings, purchases or sign-ups.',

    'pp.h3': 'Providers and recipients',
    'pp.p3': 'Data may be processed, to the extent necessary, by providers of hosting, data and customer management, bookings, payments, deliveries, communications and statistics, as well as by our accountant and by authorities where there is a legal obligation.',
    'pp.p3b': 'Where transfers outside the European Economic Area take place, they must be covered by an adequacy decision or by appropriate safeguards provided for in the GDPR. You may request information about the applicable safeguards through the contact above.',

    'pp.h4': 'Retention',
    'pp.th_data': 'Data',
    'pp.th_time': 'Period',
    'pp.c1a': 'Bookings and associated operational contacts',
    'pp.c1b': '12 months after the visit or cancellation',
    'pp.c2a': 'Waiting lists and sign-ups without a purchase',
    'pp.c2b': 'Up to 6 months after the event; if cancelled, after the cancellation',
    'pp.c3a': 'General email enquiries',
    'pp.c3b': '12 months after resolution',
    'pp.c4a': 'Invoices and tax documents',
    'pp.c4b': '10 subsequent calendar years, under the applicable law',
    'pp.c5a': 'Contacts for promotions',
    'pp.c5b': 'Until consent is withdrawn or 24 months are completed without relevant interaction by the data subject, such as a new sign-up, request or purchase',
    'pp.p4': 'The remaining data is kept only for the period necessary for the purpose: orders, during their performance and the applicable warranty and complaint periods; identifiable reviews, until the analysis and any follow-up are concluded, after which they are deleted or anonymised. Sending promotions does not, in itself, renew the retention period.',
    'pp.p4b': 'Data strictly necessary to comply with legal obligations, to defend rights, or to evidence consent and respect for objections may be retained for the period necessary for those purposes.',

    'pp.h5': 'Rights',
    'pp.p5': 'You may request access, rectification, erasure, restriction and portability of your data, where applicable, and object to processing based on legitimate interest, including direct marketing. You may withdraw consent without affecting processing carried out previously.',
    'pp.p5b': 'Exercise your rights through <a href="mailto:hey@semvergonharestaurant.com">hey@semvergonharestaurant.com</a>. We reply, as a rule, within one month, subject to the extensions provided for by law. You may also lodge a complaint with the <a href="https://www.cnpd.pt" target="_blank" rel="noopener">Comiss\u00e3o Nacional de Prote\u00e7\u00e3o de Dados</a>.',

    'pp.h6': 'Cookies',
    'pp.p6': 'Non-essential cookies, including statistics cookies, are only used with consent. You can accept, reject or change your choices in the website\u2019s cookie management mechanism, where you will find information about their purposes and duration. See the <a href="../cookies/">Cookie Policy</a>.',

    'pp.p7': 'This policy may be updated; the version in force is identified by the date above.',

    'ck.title': 'Cookie Policy',
    'ck.updated': 'Last updated: August 2026',
    'ck.what_h': 'What are cookies?',
    'ck.what_p': 'Cookies are small text files stored on your device when you visit our website. They are used to improve your browsing experience and to help us understand how the website is used.',
    'ck.types_h': 'What cookies do we use?',
    'ck.th_cookie': 'Cookie',
    'ck.th_type': 'Type',
    'ck.th_purpose': 'Purpose',
    'ck.th_duration': 'Duration',
    'ck.type_necessary': 'Necessary',
    'ck.type_functional': 'Functional',
    'ck.type_analytics': 'Analytics',
    'ck.purpose_consent': 'Stores your cookie consent choice',
    'ck.purpose_lang': 'Remembers your language preference (PT/EN)',
    'ck.purpose_ga': 'Google Analytics — collects anonymous website usage statistics',
    'ck.purpose_gid': 'Google Tag Manager — helps measure campaign and website performance',
    'ck.dur_permanent': 'Permanent',
    'ck.dur_ga': '2 years',
    'ck.dur_gid': '24 hours to 90 days',
    'ck.manage_h': 'How to manage cookies?',
    'ck.manage_p1': 'You can change or withdraw your consent at any time by clicking the button below.',
    'ck.reset_btn': 'Reset cookie preferences',
    'ck.manage_p2': 'You can also configure your browser to block or delete cookies. Check your browser settings for more information. Note that blocking cookies may affect the website\'s functionality.',
    'ck.third_h': 'Third-party cookies',
    'ck.third_p': 'We use Google Tag Manager and Google Analytics to understand how visitors interact with our website. These services may set their own cookies. For more information, see <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google\'s Privacy Policy</a>.',
    'ck.contact_h': 'Contact',
    'ck.contact_p': 'For questions about our cookie policy, contact us at <a href="mailto:hey@semvergonharestaurant.com">hey@semvergonharestaurant.com</a>.',

    'ct.hero_label': 'Contacts',
    'ct.hero_h1': 'Show up shamelessly.',
    'ct.hero_p': 'We\'re in Nazaré, facing the sea. Book a table or just drop by for a cocktail.',
    'ct.address': 'Address',
    'ct.email': 'Email',
    'ct.hours': 'Hours',
    'ct.hours_desc': 'Sun to Thu <i class="hr-dot">●</i> 12h30 - 00h00<br>Fri & Sat <i class="hr-dot">●</i> 12h30 - 02h00',
    'ct.phone': 'Phone',
    'ct.phone_note': 'Call to national mobile network',

    'vo.label': 'Gift Vouchers',
    'vo.h1a': 'Not sure what to give?',
    'vo.h1b': 'Give Sem Vergonha.',
    'vo.p': 'A voucher for the whole menu, all at once or over several visits.',
    'vo.voucher': 'Voucher',
    'vo.buy': 'Buy voucher',
    'vo.secure': 'Secure payment',
    'vo.email': 'Delivered by email',
    'vo.valid': 'Valid for 12 months',
    'vo.tag': 'Gift voucher',
    'vo.for': 'For someone special',
    'vo.tagline': 'Some gifts are given shamelessly.'
  };

  var stored = new Map();

  function collectOriginals() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      stored.set(el, el.innerHTML);
    });
  }

  function applyLang(lang) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (lang === 'en' && EN[key]) {
        el.innerHTML = EN[key];
      } else if (lang === 'pt' && stored.has(el)) {
        el.innerHTML = stored.get(el);
      }
    });
    document.documentElement.lang = lang;
    localStorage.setItem('sv_lang', lang);

    document.querySelectorAll('.lang-toggle').forEach(function (btn) {
      btn.textContent = lang === 'pt' ? 'EN' : 'PT';
    });
  }

  function toggle() {
    var current = localStorage.getItem('sv_lang') || 'pt';
    applyLang(current === 'pt' ? 'en' : 'pt');
  }

  document.addEventListener('DOMContentLoaded', function () {
    collectOriginals();

    document.querySelectorAll('.lang-toggle').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        toggle();
      });
    });

    var lang = localStorage.getItem('sv_lang');
    if (lang && lang !== 'pt') { applyLang(lang); }
  });

  window.svI18n = { toggle: toggle, applyLang: applyLang };
})();
