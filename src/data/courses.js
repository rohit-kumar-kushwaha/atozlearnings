// All course content lives here. Edit, add or remove an entry and every page updates.
// `months` is a typical length for this kind of course: change it to match your batches.
export const tracks = {
  school: { name: 'School tuition', color: 'teal' },
  diploma: { name: 'Computer courses', color: 'red' },
  code: { name: 'Programming', color: 'plum' },
}

export const courses = [
  {
    id: 'class-1-5', track: 'school', code: 'Class 1–5', name: 'Primary school tuition',
    short: 'Reading, writing, number sense and a first go at the computer.',
    who: 'Students in class 1 to 5', length: 'Full school year',
    topics: ['English reading and writing', 'Hindi', 'Mathematics and tables', 'Environmental studies', 'Computer basics', 'Homework help'],
    outcome: 'Children read with confidence, calculate without fear and keep up with school work.',
  },
  {
    id: 'class-6-8', track: 'school', code: 'Class 6–8', name: 'Middle school tuition',
    short: 'Clear concepts in maths and science before the board years begin.',
    who: 'Students in class 6 to 8', length: 'Full school year',
    topics: ['Mathematics', 'Science', 'English grammar and writing', 'Hindi', 'Social science', 'Computer studies'],
    outcome: 'Students understand the ideas behind the formulas, which makes class 9 much easier.',
  },
  {
    id: 'class-9-10', track: 'school', code: 'Class 9–10', name: 'High school and board preparation',
    short: 'Full syllabus, revision and answer-writing practice for board exams.',
    who: 'Students in class 9 and 10', length: 'Full school year',
    topics: ['Mathematics', 'Physics, chemistry and biology', 'English', 'Hindi', 'Social science', 'Sample papers and revision'],
    outcome: 'Students finish the syllabus with time left to revise and practise full papers.',
  },
  {
    id: 'dca', track: 'diploma', code: 'DCA', name: 'Diploma in Computer Applications', months: 6,
    short: 'The everyday computer skills most office jobs ask for.',
    who: 'Anyone who has finished class 10 or 12',
    topics: ['Computer fundamentals', 'Windows and file management', 'MS Word, Excel and PowerPoint', 'Internet and email', 'Typing practice', 'Introduction to databases'],
    outcome: 'You can prepare documents, handle spreadsheets and work comfortably in an office.',
  },
  {
    id: 'adca', track: 'diploma', code: 'ADCA', name: 'Advanced Diploma in Computer Applications', months: 12,
    short: 'Goes past DCA into accounting, design and web basics.',
    who: 'Anyone who has finished class 10 or 12',
    topics: ['Everything in DCA', 'Advanced Excel', 'Accounting with Tally', 'Design and page layout', 'HTML and web basics', 'Final project'],
    outcome: 'You leave with a wider skill set and a finished project to show.',
  },
  {
    id: 'pgdca', track: 'diploma', code: 'PGDCA', name: 'Post Graduate Diploma in Computer Applications', months: 12,
    short: 'A one-year computer course for graduates from any subject.',
    who: 'Graduates in any subject',
    topics: ['Computer organisation', 'Operating systems', 'Programming in C', 'Database management', 'Systems analysis and design', 'Web technology and project'],
    outcome: 'You add a solid computing base to your degree, for work or further study.',
  },
  {
    id: 'tally', track: 'diploma', code: 'Tally', name: 'Accounting with Tally and GST', months: 3,
    short: 'Keep books, raise invoices and work with GST entries.',
    who: 'Commerce students, shop owners and office staff',
    topics: ['Accounting basics', 'Company and ledger setup', 'Vouchers and invoices', 'Stock and inventory', 'GST entries', 'Reports and backup'],
    outcome: 'You can maintain day-to-day accounts for a small business.',
  },
  {
    id: 'web-development', track: 'code', code: 'Web development', name: 'Website development training',
    length: 'Ask us for the course length',
    short: 'Learn to plan, build and publish complete websites.',
    who: 'Anyone who wants to build websites, beginners included',
    topics: ['HTML page structure', 'CSS design and layout', 'JavaScript for interaction', 'Websites that fit mobile screens', 'Introduction to React', 'Domain, hosting and publishing'],
    outcome: 'You can build a website from an empty page and put it online.',
  },
  {
    id: 'python', track: 'code', code: 'Python', name: 'Python programming', months: 3,
    short: 'The friendliest first language, used in automation and data work.',
    who: 'Beginners, class 9 and above',
    topics: ['Variables, conditions and loops', 'Functions and modules', 'Lists, dictionaries and strings', 'Files and errors', 'Object-oriented Python', 'Mini project'],
    outcome: 'You can write your own scripts and solve problems in code.',
  },
  {
    id: 'java', track: 'code', code: 'Java', name: 'Java programming', months: 4,
    short: 'Learn object-oriented programming properly, step by step.',
    who: 'College students and serious beginners',
    topics: ['Java basics and syntax', 'Classes and objects', 'Inheritance and interfaces', 'Collections', 'Exceptions and files', 'JDBC and project'],
    outcome: 'You can design and build a complete Java application.',
  },
  {
    id: 'javascript', track: 'code', code: 'JavaScript', name: 'JavaScript and web pages', months: 4,
    short: 'Build web pages that respond to the people using them.',
    who: 'Anyone who wants to make websites',
    topics: ['HTML and CSS', 'JavaScript basics', 'Working with the page', 'Events and forms', 'Fetching data', 'Introduction to React'],
    outcome: 'You can build an interactive website and put it online.',
  },
  {
    id: 'data-structures', track: 'code', code: 'DS', name: 'Data structures', months: 3,
    short: 'How programs organise data, and how to choose the right way.',
    who: 'Students who know one programming language',
    topics: ['Arrays and strings', 'Linked lists', 'Stacks and queues', 'Trees and graphs', 'Searching and sorting', 'Measuring efficiency'],
    outcome: 'You are ready for college exams and coding interview questions.',
  },
  {
    id: 'rdbms', track: 'code', code: 'RDBMS', name: 'Databases and SQL', months: 2,
    short: 'Store, connect and query information with SQL.',
    who: 'College students and future developers',
    topics: ['Tables and keys', 'SELECT queries', 'Joins', 'Normalisation', 'Views and transactions', 'Database design project'],
    outcome: 'You can design a database and get answers out of it.',
  },
  {
    id: 'c-cpp', track: 'code', code: 'C, C++', name: 'C and C++ programming', months: 4,
    short: 'The classic starting point for BCA, B.Tech and PGDCA students.',
    who: 'College students and beginners',
    topics: ['C basics and control flow', 'Functions and arrays', 'Pointers and memory', 'Structures and files', 'Classes in C++', 'Mini project'],
    outcome: 'You understand what happens underneath every other language.',
  },
]

export const getCourse = (id) => courses.find((c) => c.id === id)
export const courseLength = (c) => c.length || `About ${c.months} months`

export const courseForClass = (n) => getCourse(n <= 5 ? 'class-1-5' : n <= 8 ? 'class-6-8' : 'class-9-10')
