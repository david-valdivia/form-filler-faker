// Fake Data Generators

const FakeDataGenerators = {
  // Name generators
  firstName: () => {
    const names = [
      'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
      'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
      'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
      'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
      'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
      'Emma', 'Olivia', 'Ava', 'Sophia', 'Isabella', 'Mia', 'Charlotte', 'Amelia',
      'Liam', 'Noah', 'Oliver', 'Elijah', 'Lucas', 'Mason', 'Logan', 'Alexander'
    ];
    return names[Math.floor(Math.random() * names.length)];
  },

  lastName: () => {
    const names = [
      'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
      'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
      'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
      'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
      'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
      'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell'
    ];
    return names[Math.floor(Math.random() * names.length)];
  },

  fullName: () => {
    return `${FakeDataGenerators.firstName()} ${FakeDataGenerators.lastName()}`;
  },

  // Email generator
  email: () => {
    const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'test.com', 'example.com'];
    const firstName = FakeDataGenerators.firstName().toLowerCase();
    const lastName = FakeDataGenerators.lastName().toLowerCase();
    const num = Math.floor(Math.random() * 999);
    const domain = domains[Math.floor(Math.random() * domains.length)];
    return `${firstName}.${lastName}${num}@${domain}`;
  },

  // Phone generator - valid US number that passes intlTelInput/libphonenumber validation
  // Format: <real US area code> + 555 + <4-digit subscriber>
  // Example: 2015551232 -> (201) 555-1232
  // Uses real assigned NANP area codes (random first digit can produce unassigned codes
  // that fail isValidNumber/getNumberType). 555 exchange is the reserved fictional prefix
  // libphonenumber accepts and classifies as a known number type.
  phone: () => {
    const areaCodes = [
      '201', '202', '203', '205', '206', '207', '208', '209', '210', '212',
      '213', '214', '215', '216', '217', '218', '219', '224', '225', '228',
      '229', '231', '234', '239', '240', '248', '251', '252', '253', '254',
      '256', '260', '262', '267', '269', '270', '276', '281', '301', '302',
      '303', '304', '305', '307', '308', '309', '310', '312', '313', '314',
      '315', '316', '317', '318', '319', '320', '321', '323', '325', '330',
      '331', '334', '336', '337', '339', '347', '351', '352', '360', '361',
      '386', '401', '402', '404', '405', '406', '407', '408', '409', '410',
      '412', '413', '414', '415', '417', '419', '423', '424', '425', '430',
      '432', '434', '435', '440', '443', '469', '478', '480', '484', '501',
      '502', '503', '504', '505', '507', '508', '509', '510', '512', '513',
      '515', '516', '517', '518', '530', '540', '541', '551', '559', '561',
      '562', '563', '567', '570', '571', '573', '574', '580', '585', '586',
      '601', '602', '603', '605', '606', '607', '608', '609', '610', '612',
      '614', '615', '616', '617', '618', '619', '620', '623', '626', '630',
      '631', '636', '641', '646', '650', '651', '660', '661', '662', '678',
      '682', '701', '702', '703', '704', '706', '707', '708', '712', '713',
      '714', '715', '716', '717', '718', '719', '720', '724', '727', '731',
      '732', '734', '737', '740', '754', '757', '760', '763', '765', '770',
      '772', '773', '774', '775', '781', '785', '786', '801', '802', '803',
      '804', '805', '806', '808', '810', '812', '813', '814', '815', '816',
      '817', '818', '828', '830', '831', '832', '843', '845', '847', '848',
      '850', '856', '857', '858', '859', '860', '862', '863', '864', '865',
      '870', '901', '903', '904', '906', '907', '908', '909', '910', '912',
      '913', '914', '915', '916', '917', '918', '919', '920', '925', '928',
      '936', '937', '940', '941', '947', '949', '951', '952', '954', '956',
      '970', '971', '972', '973', '975', '978', '979', '980', '985', '989'
    ];

    const areaCode = areaCodes[Math.floor(Math.random() * areaCodes.length)];
    const subscriber = String(Math.floor(Math.random() * 10000)).padStart(4, '0');

    return `${areaCode}555${subscriber}`;
  },

  // Address generators
  streetAddress: () => {
    const streetNames = [
      'Main St', 'Oak Ave', 'Maple Dr', 'Cedar Ln', 'Park Blvd', 'Washington St',
      'Lake Rd', 'Hill St', 'Pine St', 'Elm St', 'Sunset Blvd', 'Broadway',
      'First Ave', 'Second St', 'Market St', 'Church St', 'Spring St', 'College Ave'
    ];
    const num = Math.floor(Math.random() * 9999) + 1;
    const street = streetNames[Math.floor(Math.random() * streetNames.length)];
    return `${num} ${street}`;
  },

  city: () => {
    const cities = [
      'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia',
      'San Antonio', 'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville',
      'Fort Worth', 'Columbus', 'San Francisco', 'Charlotte', 'Indianapolis', 'Seattle',
      'Denver', 'Boston', 'Portland', 'Miami', 'Atlanta', 'Detroit', 'Nashville'
    ];
    return cities[Math.floor(Math.random() * cities.length)];
  },

  state: () => {
    const states = [
      'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
      'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
      'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
      'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
      'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
    ];
    return states[Math.floor(Math.random() * states.length)];
  },

  zipCode: () => {
    return String(Math.floor(Math.random() * 90000) + 10000);
  },

  country: () => {
    const countries = [
      'United States', 'Canada', 'United Kingdom', 'Australia', 'Germany',
      'France', 'Spain', 'Italy', 'Mexico', 'Brazil', 'Japan', 'China'
    ];
    return countries[Math.floor(Math.random() * countries.length)];
  },

  // Date generators
  birthday: () => {
    const year = Math.floor(Math.random() * 50) + 1950; // 1950-2000
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    return `${month}/${day}/${year}`;
  },

  date: () => {
    const year = new Date().getFullYear();
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    return `${month}/${day}/${year}`;
  },

  // Company generators
  company: () => {
    const prefixes = ['Tech', 'Global', 'Smart', 'Dynamic', 'Innovative', 'Digital', 'Cloud', 'Quantum'];
    const suffixes = ['Solutions', 'Systems', 'Industries', 'Corporation', 'Group', 'Technologies', 'Labs', 'Inc'];
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    return `${prefix} ${suffix}`;
  },

  jobTitle: () => {
    const titles = [
      'Software Engineer', 'Product Manager', 'Designer', 'Data Analyst',
      'Marketing Manager', 'Sales Representative', 'Accountant', 'HR Manager',
      'Customer Support', 'Operations Manager', 'Business Analyst', 'Developer',
      'Project Manager', 'Quality Assurance', 'System Administrator'
    ];
    return titles[Math.floor(Math.random() * titles.length)];
  },

  // Internet generators
  username: () => {
    const first = FakeDataGenerators.firstName().toLowerCase();
    const last = FakeDataGenerators.lastName().toLowerCase();
    const num = Math.floor(Math.random() * 999);
    const formats = [
      `${first}${last}${num}`,
      `${first}_${last}`,
      `${first}.${last}`,
      `${first}${num}`
    ];
    return formats[Math.floor(Math.random() * formats.length)];
  },

  url: () => {
    const domains = ['example', 'test', 'demo', 'sample', 'mysite'];
    const tlds = ['com', 'net', 'org', 'io', 'co'];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    const tld = tlds[Math.floor(Math.random() * tlds.length)];
    return `https://www.${domain}.${tld}`;
  },

  // Number generators
  number: (min = 1, max = 100) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  age: () => {
    return Math.floor(Math.random() * 70) + 18;
  },

  // Credit card (fake/test numbers)
  creditCard: () => {
    // Generates test credit card numbers (NOT REAL)
    const prefix = '4532'; // Visa test prefix
    let number = prefix;
    for (let i = 0; i < 12; i++) {
      number += Math.floor(Math.random() * 10);
    }
    return number.match(/.{1,4}/g).join(' ');
  },

  cvv: () => {
    return String(Math.floor(Math.random() * 900) + 100);
  },

  // Text generators
  paragraph: () => {
    const sentences = [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse.',
      'Excepteur sint occaecat cupidatat non proident sunt in culpa.'
    ];
    const numSentences = Math.floor(Math.random() * 3) + 2;
    let paragraph = '';
    for (let i = 0; i < numSentences; i++) {
      paragraph += sentences[Math.floor(Math.random() * sentences.length)] + ' ';
    }
    return paragraph.trim();
  },

  sentence: () => {
    const subjects = ['The user', 'A developer', 'The system', 'This application'];
    const verbs = ['creates', 'manages', 'processes', 'generates', 'handles'];
    const objects = ['data efficiently', 'information quickly', 'requests properly', 'tasks automatically'];

    const subject = subjects[Math.floor(Math.random() * subjects.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const object = objects[Math.floor(Math.random() * objects.length)];

    return `${subject} ${verb} ${object}.`;
  }
};

// Real, valid ZIP codes per US state (3-4 representative ones each, for randomizing).
// Used to pair a generated/selected state with a matching ZIP code.
const US_STATE_ZIPS = {
  AL: ['35201', '36101', '35801', '36601'],
  AK: ['99501', '99701', '99801', '99901'],
  AZ: ['85001', '85701', '85201', '86001'],
  AR: ['72201', '72701', '72401', '71601'],
  CA: ['90001', '94101', '95814', '92101'],
  CO: ['80201', '80901', '80301', '81001'],
  CT: ['06101', '06501', '06601', '06901'],
  DE: ['19901', '19801', '19701', '19958'],
  FL: ['32201', '33101', '33601', '32801'],
  GA: ['30301', '31401', '30901', '31201'],
  HI: ['96801', '96720', '96732', '96766'],
  ID: ['83701', '83201', '83401', '83814'],
  IL: ['60601', '62701', '61601', '61801'],
  IN: ['46201', '46801', '47401', '46601'],
  IA: ['50301', '52401', '52801', '50701'],
  KS: ['66101', '67201', '66601', '66044'],
  KY: ['40201', '40501', '41101', '42101'],
  LA: ['70112', '70801', '71101', '70501'],
  ME: ['04101', '04330', '04401', '04240'],
  MD: ['21201', '20601', '21701', '21401'],
  MA: ['02101', '01601', '01101', '02740'],
  MI: ['48201', '49501', '48901', '48601'],
  MN: ['55401', '55101', '55801', '55901'],
  MS: ['39201', '39501', '39530', '38801'],
  MO: ['63101', '64101', '65801', '65201'],
  MT: ['59101', '59601', '59801', '59401'],
  NE: ['68101', '68501', '68801', '69101'],
  NV: ['89101', '89501', '89701', '89030'],
  NH: ['03101', '03301', '03801', '03060'],
  NJ: ['07101', '08601', '07302', '08101'],
  NM: ['87101', '87501', '88001', '87401'],
  NY: ['10001', '12201', '14201', '13201'],
  NC: ['28201', '27601', '27401', '27101'],
  ND: ['58102', '58501', '58201', '58701'],
  OH: ['43201', '44101', '45201', '43601'],
  OK: ['73101', '74101', '73501', '74401'],
  OR: ['97201', '97301', '97401', '97701'],
  PA: ['19101', '15201', '17101', '18101'],
  RI: ['02901', '02840', '02886', '02895'],
  SC: ['29201', '29401', '29601', '29501'],
  SD: ['57101', '57501', '57701', '57401'],
  TN: ['37201', '38101', '37401', '37901'],
  TX: ['75201', '77001', '78701', '78201'],
  UT: ['84101', '84601', '84401', '84321'],
  VT: ['05401', '05601', '05701', '05301'],
  VA: ['23218', '23451', '22301', '23501'],
  WA: ['98101', '99201', '98401', '98501'],
  WV: ['25301', '26501', '25701', '26101'],
  WI: ['53201', '53701', '54301', '54901'],
  WY: ['82001', '82601', '82070', '82801'],
  DC: ['20001', '20002', '20003', '20009']
};

// Full state name -> 2-letter abbreviation, so select dropdowns with full names also match.
const US_STATE_NAMES = {
  'alabama': 'AL', 'alaska': 'AK', 'arizona': 'AZ', 'arkansas': 'AR',
  'california': 'CA', 'colorado': 'CO', 'connecticut': 'CT', 'delaware': 'DE',
  'florida': 'FL', 'georgia': 'GA', 'hawaii': 'HI', 'idaho': 'ID',
  'illinois': 'IL', 'indiana': 'IN', 'iowa': 'IA', 'kansas': 'KS',
  'kentucky': 'KY', 'louisiana': 'LA', 'maine': 'ME', 'maryland': 'MD',
  'massachusetts': 'MA', 'michigan': 'MI', 'minnesota': 'MN', 'mississippi': 'MS',
  'missouri': 'MO', 'montana': 'MT', 'nebraska': 'NE', 'nevada': 'NV',
  'new hampshire': 'NH', 'new jersey': 'NJ', 'new mexico': 'NM', 'new york': 'NY',
  'north carolina': 'NC', 'north dakota': 'ND', 'ohio': 'OH', 'oklahoma': 'OK',
  'oregon': 'OR', 'pennsylvania': 'PA', 'rhode island': 'RI', 'south carolina': 'SC',
  'south dakota': 'SD', 'tennessee': 'TN', 'texas': 'TX', 'utah': 'UT',
  'vermont': 'VT', 'virginia': 'VA', 'washington': 'WA', 'west virginia': 'WV',
  'wisconsin': 'WI', 'wyoming': 'WY', 'district of columbia': 'DC'
};

// Normalize a state value (abbreviation or full name, any case) to its 2-letter code.
// Returns null if it can't be matched (e.g. a "Select a state" placeholder option).
function normalizeStateAbbr(value) {
  if (!value) return null;
  const v = String(value).trim();
  const upper = v.toUpperCase();
  if (US_STATE_ZIPS[upper]) return upper;
  return US_STATE_NAMES[v.toLowerCase()] || null;
}

// Pick a random valid ZIP for the given state (abbr or full name).
// Falls back to a generic random ZIP when the state is unknown.
function zipForState(state) {
  const abbr = normalizeStateAbbr(state);
  const zips = abbr && US_STATE_ZIPS[abbr];
  if (zips && zips.length) {
    return zips[Math.floor(Math.random() * zips.length)];
  }
  return FakeDataGenerators.zipCode();
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FakeDataGenerators;
  module.exports.US_STATE_ZIPS = US_STATE_ZIPS;
  module.exports.US_STATE_NAMES = US_STATE_NAMES;
  module.exports.normalizeStateAbbr = normalizeStateAbbr;
  module.exports.zipForState = zipForState;
}
