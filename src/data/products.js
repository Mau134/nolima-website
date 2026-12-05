import {
  GraduationCap, Calculator, ScanBarcode, Landmark,
  Receipt, Wallet, FileSpreadsheet, MessageSquareText, CalendarDays, Smartphone,
  BookOpenCheck, FileText, Scale, Banknote, ChartPie, Users,
  ShoppingCart, Boxes, Store, Printer, Undo2, Clock,
  PiggyBank, HandCoins, CalendarClock, Gift, UserRound, ClipboardCheck,
  ShieldCheck, History,
} from 'lucide-react';

export const CONTACT_EMAIL = 'info.nolimatechconsulting@gmail.com';
export const CONTACT_PHONE = '+265 990 252 341';
// Derived from CONTACT_PHONE: change the number above and these follow.
const PHONE_DIGITS = CONTACT_PHONE.replace(/\D/g, ''); // "265990252341"
export const PHONE_LINK = `tel:+${PHONE_DIGITS}`;
export const WHATSAPP_LINK = `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent('Hello Nolima, I would like to know more about your products.')}`;

/*
 * Every product the site shows. Edit the text here and every page updates.
 * `accent` picks the product's colour (see .accent-* in styles.css).
 */
export const products = [
  {
    slug: 'school',
    name: 'Nolima School Management System',
    short: 'School Management',
    icon: GraduationCap,
    accent: 'green',
    tagline: 'Fees, results and parent communication in one simple, secure system.',
    summary:
      'Built for schools of every size. Staff use it in a web browser; students and parents use it on their phones. Nothing to install and nothing to maintain at the school.',
    audience: 'Primary and secondary schools, colleges and training institutions.',
    highlights: ['Fees ledger and receipts', 'Results and broadsheets', 'Parent portal and SMS'],
    features: [
      { icon: Receipt, title: 'Every payment accounted for', text: 'Bills, payments, discounts and bursaries in one ledger. Balances are always up to date and every payment gets a numbered receipt.' },
      { icon: Wallet, title: 'Getting paid, faster', text: 'Parents upload proof of bank payments on the portal. The bursar approves it and a receipt is issued, with no lost deposit slips.' },
      { icon: FileSpreadsheet, title: 'Results in days, not weeks', text: 'Teachers enter marks once. Averages, positions, broadsheets and trends are calculated for you.' },
      { icon: MessageSquareText, title: 'Parents in the loop', text: 'SMS fee reminders, school notices, email updates and a parent inbox answered by the right staff member.' },
      { icon: CalendarDays, title: 'Timetables', text: 'Class and teacher timetables, shared with students on the portal.' },
      { icon: Smartphone, title: 'The school in every pocket', text: 'Fees, receipts, results and notices on any phone with a browser. No app to download.' },
    ],
    screenshots: [
      { src: '/images/dashboard.jpg', alt: 'Staff dashboard showing fees collected, outstanding balances and quick actions', caption: 'Staff dashboard' },
      { src: '/images/fees-statement.jpg', alt: "A student's fees statement with charges, payments and running balance", caption: 'Fees statement' },
      { src: '/images/sms-reminders.jpg', alt: 'Sending SMS fee reminders to parents with outstanding balances', caption: 'SMS reminders' },
      { src: '/images/results.jpg', alt: 'Results broadsheet with averages and positions', caption: 'Results broadsheet' },
    ],
    phoneShot: { src: '/images/portal-phone.jpg', alt: 'Student portal on a phone showing fees due, term average and class position' },
    plans: [
      { name: 'Fees', text: 'Fees ledger, billing, receipts, payments and arrears reports.' },
      { name: 'School', text: 'Everything in Fees, plus academics, timetables, notices and email to parents.', featured: true },
      { name: 'School Plus', text: 'Everything in School, plus proof-of-payment uploads, SMS reminders and custom access.' },
    ],
    plansNote: 'One fixed fee per term for the whole school, with no per-student counting. Setup, data import and staff training are included.',
  },
  {
    slug: 'accounting',
    name: 'Nolima Accounting',
    short: 'Accounting',
    icon: Calculator,
    accent: 'blue',
    tagline: 'Clear books, on time, without the spreadsheet headaches.',
    summary:
      'Online accounting for small and growing businesses and organisations. Record income and expenses, send invoices, reconcile the bank and see where you stand at any moment.',
    audience: 'SMEs, NGOs, churches, clubs and accounting firms managing several clients.',
    highlights: ['Invoices and quotations', 'Bank reconciliation', 'Financial statements'],
    features: [
      { icon: BookOpenCheck, title: 'Double-entry ledger', text: 'A proper chart of accounts and journals underneath, kept simple on top for everyday users.' },
      { icon: FileText, title: 'Invoices and quotations', text: 'Professional quotations and invoices in your currency, with customer statements and payment tracking.' },
      { icon: Banknote, title: 'Expenses and bills', text: 'Record supplier bills and expenses, attach receipts and know what is due and when.' },
      { icon: Scale, title: 'Bank reconciliation', text: 'Match bank statement lines to your records and spot what is missing quickly.' },
      { icon: ChartPie, title: 'Reports that make sense', text: 'Profit and loss, balance sheet, trial balance, cash flow and tax summaries, ready when you need them.' },
      { icon: Users, title: 'Roles and audit trail', text: 'Separate logins for owners, accountants and clerks, with a record of who changed what.' },
    ],
  },
  {
    slug: 'pos',
    name: 'Nolima POS',
    short: 'Point of Sale',
    icon: ScanBarcode,
    accent: 'amber',
    tagline: 'Sell faster, track every item, and close the day with confidence.',
    summary:
      'A point-of-sale and stock system for shops, pharmacies, hardware stores, restaurants and wholesalers. Quick at the counter, with full visibility for the owner.',
    audience: 'Retail shops, supermarkets, pharmacies, hardware stores, restaurants and wholesalers.',
    highlights: ['Fast checkout', 'Stock control', 'Daily sales reports'],
    features: [
      { icon: ShoppingCart, title: 'Fast checkout', text: 'Barcode scanning or quick search, discounts and split payments across cash, card and mobile money.' },
      { icon: Boxes, title: 'Stock control', text: 'Live stock levels, low-stock alerts, purchase orders and stock takes that actually balance.' },
      { icon: Store, title: 'One or many branches', text: 'Run several shops from one account, and move stock between branches.' },
      { icon: Printer, title: 'Receipts', text: 'Printed or digital receipts with your business details on every sale.' },
      { icon: Undo2, title: 'Returns and voids', text: 'Controlled returns and voids that need the right permission, so nothing goes missing quietly.' },
      { icon: Clock, title: 'Shifts and cash-up', text: 'Open and close cashier shifts, count the drawer and see any difference straight away.' },
    ],
  },
  {
    slug: 'sacco',
    name: 'Nolima SACCO Management System',
    short: 'SACCO Management',
    icon: Landmark,
    accent: 'teal',
    tagline: 'Savings, shares and loans managed with the care members expect.',
    summary:
      'A complete system for savings and credit cooperatives: members, savings, shares, loans and dividends in one place, with statements members can trust.',
    audience: 'SACCOs, village savings groups, staff welfare funds and microfinance institutions.',
    highlights: ['Savings and shares', 'Loans and repayments', 'Member statements'],
    features: [
      { icon: UserRound, title: 'Member register', text: 'Member details, next of kin, guarantors and documents, searchable in seconds.' },
      { icon: PiggyBank, title: 'Savings and shares', text: 'Deposits, withdrawals and share contributions posted correctly, with running balances.' },
      { icon: HandCoins, title: 'Loans from start to finish', text: 'Applications, guarantor checks, approval, disbursement, repayment schedules and interest.' },
      { icon: CalendarClock, title: 'Arrears and follow-up', text: 'See overdue loans at a glance and remind members by SMS before it becomes a problem.' },
      { icon: Gift, title: 'Dividends and interest', text: 'Calculate and post year-end dividends and interest on savings without manual spreadsheets.' },
      { icon: ClipboardCheck, title: 'Reports for the board', text: 'Portfolio, liquidity and member reports for management, the board and the AGM.' },
    ],
  },
];

export const securityPoints = [
  { icon: ShieldCheck, title: 'Each client kept separate', text: "Your organisation's data is walled off from everyone else's." },
  { icon: Users, title: 'The right access for each person', text: 'Every user has their own login and sees only what their role needs.' },
  { icon: History, title: 'A record of who did what', text: 'Important actions are logged with the person and the time, and receipts cannot be deleted.' },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
