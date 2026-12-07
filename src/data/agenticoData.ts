export interface AgentSketch {
  id: string;
  title: string;
  promptMatch: string;
  trigger: string;
  handsOffWhen: string;
  steps: string[];
  connectsTo: string[];
  whereToStart: string;
}

export interface DepartmentAgent {
  id: string;
  name: string;
  description: string;
  tools: string[];
  asksPersonWhen: string;
  sketch: AgentSketch;
}

export interface DepartmentGroup {
  id: 'sales' | 'support' | 'operations' | 'finance';
  number: string;
  label: string;
  agents: DepartmentAgent[];
}

export const QUICK_SKETCH_PROMPTS = [
  'Reply to every new lead within a minute',
  'Resolve refund and order-status tickets',
  'Match invoices to purchase orders',
  'Send the Monday numbers to Slack',
];

export const AGENT_SKETCHES: Record<string, AgentSketch> = {
  lead: {
    id: 'lead',
    title: 'Lead Responder',
    promptMatch: 'Reply to every new lead within a minute',
    trigger: 'A new inbound form or email lands in your CRM.',
    handsOffWhen: 'Deal size is enterprise or the prospect asks for custom pricing.',
    steps: [
      'Enriches the company domain, headcount, and tech stack',
      'Scores the lead against your ideal customer profile',
      'Drafts a tailored reply referencing their industry and tools',
      'Stages the response in your inbox or sends within policy',
    ],
    connectsTo: ['HubSpot', 'Salesforce', 'Gmail', 'Slack'],
    whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
  },
  refund: {
    id: 'refund',
    title: 'Ticket Resolver',
    promptMatch: 'Resolve refund and order-status tickets',
    trigger: 'A customer writes in asking about an order or refund.',
    handsOffWhen: 'The refund exceeds $50 or customer sentiment is frustrated.',
    steps: [
      'Reads the ticket and looks up the order in your store & Stripe',
      'Checks your return window and warranty policy',
      'Drafts a grounded reply with live tracking or refund status',
      'Routes edge cases to your team with a 1-click Slack approval',
    ],
    connectsTo: ['Zendesk', 'Stripe', 'Shopify', 'Slack'],
    whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
  },
  invoice: {
    id: 'invoice',
    title: 'Invoice Processor',
    promptMatch: 'Match invoices to purchase orders',
    trigger: 'An invoice or payment record comes in.',
    handsOffWhen: "Amounts don't match, or the vendor is new.",
    steps: [
      'Reads every line from the document',
      'Matches it to the purchase order or ledger',
      "Flags anything that doesn't match",
      'Prepares clean items for approval',
    ],
    connectsTo: ['Email', 'Accounting', 'Sheets'],
    whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
  },
  reporting: {
    id: 'reporting',
    title: 'Reporting Agent',
    promptMatch: 'Send the Monday numbers to Slack',
    trigger: 'Every Monday at 7:00 AM, or on demand in Slack.',
    handsOffWhen: 'A metric drops more than 15% week-over-week.',
    steps: [
      'Pulls revenue, pipeline, and support metrics from your tools',
      'Compares this week against last week and quarterly targets',
      'Highlights anomalies with links to the underlying records',
      'Posts a clean executive summary to #leadership',
    ],
    connectsTo: ['Stripe', 'HubSpot', 'Postgres', 'Slack'],
    whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
  },
};

export function matchPromptToSketch(input: string): AgentSketch {
  const q = input.toLowerCase();
  if (q.includes('invoice') || q.includes('po') || q.includes('finance') || q.includes('bill')) {
    return { ...AGENT_SKETCHES.invoice, promptMatch: input || AGENT_SKETCHES.invoice.promptMatch };
  }
  if (q.includes('refund') || q.includes('ticket') || q.includes('support') || q.includes('order')) {
    return { ...AGENT_SKETCHES.refund, promptMatch: input || AGENT_SKETCHES.refund.promptMatch };
  }
  if (q.includes('monday') || q.includes('report') || q.includes('slack') || q.includes('number')) {
    return { ...AGENT_SKETCHES.reporting, promptMatch: input || AGENT_SKETCHES.reporting.promptMatch };
  }
  return {
    ...AGENT_SKETCHES.lead,
    title: input.trim().length > 4 && !q.includes('lead') ? 'Custom Workflow Agent' : AGENT_SKETCHES.lead.title,
    promptMatch: input || AGENT_SKETCHES.lead.promptMatch,
  };
}

export const DEPARTMENT_GROUPS: DepartmentGroup[] = [
  {
    id: 'sales',
    number: '01',
    label: 'Sales',
    agents: [
      {
        id: 'lead-responder',
        name: 'Lead Responder',
        description:
          'Researches every inbound lead, scores it against your ideal customer and drafts a reply before your team opens Slack.',
        tools: ['CRM', 'Email', 'Enrichment'],
        asksPersonWhen: 'Deal size is enterprise or the lead asks for custom terms.',
        sketch: AGENT_SKETCHES.lead,
      },
      {
        id: 'meeting-prepper',
        name: 'Meeting Prepper',
        description:
          'Sends your rep a one-page brief before each call: who they are, what changed, past tickets, and likely objections.',
        tools: ['Calendar', 'CRM', 'LinkedIn'],
        asksPersonWhen: 'Always advisory. Delivers the brief 30 minutes before the call.',
        sketch: {
          id: 'meeting-prepper',
          title: 'Meeting Prepper',
          promptMatch: 'Brief reps before every discovery call',
          trigger: '30 minutes before a prospect call on your calendar.',
          handsOffWhen: 'Never acts externally—prepares internal briefs only.',
          steps: [
            'Reads calendar invite and attendees',
            'Pulls prior CRM notes, open support tickets, and LinkedIn news',
            'Summarizes key talking points and risks in one page',
            'DMs the account executive in Slack',
          ],
          connectsTo: ['Google Calendar', 'HubSpot', 'Slack'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
      {
        id: 'followup-closer',
        name: 'Follow-up Closer',
        description:
          'Turns call notes into CRM updates, next steps, and a tailored follow-up email, so nothing slips after a good demo.',
        tools: ['Gong', 'CRM', 'Gmail'],
        asksPersonWhen: 'Before sending any external email or changing deal stage.',
        sketch: {
          id: 'followup-closer',
          title: 'Follow-up Closer',
          promptMatch: 'Turn call transcripts into CRM updates & follow-ups',
          trigger: 'A recorded sales call finishes.',
          handsOffWhen: 'Always asks the rep for 1-click send approval.',
          steps: [
            'Extracts pain points, timeline, and budget from the transcript',
            'Updates structured CRM fields cleanly',
            'Drafts a crisp recap email with agreed next steps',
            'Pings the rep in Slack to review and send',
          ],
          connectsTo: ['Gong', 'Salesforce', 'Gmail', 'Slack'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
    ],
  },
  {
    id: 'support',
    number: '02',
    label: 'Support',
    agents: [
      {
        id: 'ticket-resolver',
        name: 'Ticket Resolver',
        description:
          'Looks up the order, checks your policy and resolves routine tickets like refunds, tracking and account changes.',
        tools: ['Helpdesk', 'Store', 'Docs'],
        asksPersonWhen: 'the customer is upset or policy is unclear.',
        sketch: AGENT_SKETCHES.refund,
      },
      {
        id: 'triage-agent',
        name: 'Triage Agent',
        description:
          'Reads every incoming message, tags intent and urgency, and routes it to the right person with context attached.',
        tools: ['Helpdesk', 'Slack', 'Email'],
        asksPersonWhen: 'always. It routes, people reply.',
        sketch: {
          id: 'triage-agent',
          title: 'Triage Agent',
          promptMatch: 'Classify and route incoming support messages',
          trigger: 'A new email, chat, or ticket arrives in your helpdesk.',
          handsOffWhen: 'Urgent outage or VIP account detected.',
          steps: [
            'Detects language, intent, and customer tier',
            'Looks up account ARR and recent incidents',
            'Applies structured tags and priority score',
            'Assigns to the right queue with a 2-line summary',
          ],
          connectsTo: ['Zendesk', 'Intercom', 'Slack'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
      {
        id: 'front-desk',
        name: 'Front Desk Agent',
        description:
          'Answers common questions and books appointments on WhatsApp, web chat or phone, in your customer’s language.',
        tools: ['WhatsApp', 'Calendar', 'Docs'],
        asksPersonWhen: 'request is outside its booking rules.',
        sketch: {
          id: 'front-desk',
          title: 'Front Desk Agent',
          promptMatch: 'Answer FAQs and book appointments 24/7',
          trigger: 'A customer messages via web chat or WhatsApp.',
          handsOffWhen: 'Custom quote or complaint requires human care.',
          steps: [
            'Answers grounded questions from your approved docs',
            'Checks live team calendar availability',
            'Books the slot and sends calendar confirmation',
            'Logs the conversation in your CRM',
          ],
          connectsTo: ['WhatsApp', 'Cal.com', 'CRM'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
    ],
  },
  {
    id: 'operations',
    number: '03',
    label: 'Operations',
    agents: [
      {
        id: 'reporting-agent',
        name: 'Reporting Agent',
        description:
          'Pulls weekly KPIs from your tools, spots anomalies, and posts a clean Monday morning brief to Slack.',
        tools: ['Postgres', 'Stripe', 'Slack'],
        asksPersonWhen: 'Metrics deviate more than 15% from baseline.',
        sketch: AGENT_SKETCHES.reporting,
      },
      {
        id: 'vendor-onboarder',
        name: 'Vendor Onboarder',
        description:
          'Collects W-9s, security questionnaires, and contracts from new vendors and chases missing items automatically.',
        tools: ['Drive', 'DocuSign', 'Email'],
        asksPersonWhen: 'A vendor flags non-standard legal or security terms.',
        sketch: {
          id: 'vendor-onboarder',
          title: 'Vendor Onboarder',
          promptMatch: 'Automate vendor document collection & checks',
          trigger: 'A new vendor is approved in procurement.',
          handsOffWhen: 'Insurance or compliance documents fail validation.',
          steps: [
            'Sends onboarding packet and checklist to the vendor',
            'Verifies uploaded tax and insurance PDFs',
            'Follows up politely on missing items',
            'Creates the vendor record once complete',
          ],
          connectsTo: ['Google Drive', 'DocuSign', 'Slack'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
      {
        id: 'qa-auditor',
        name: 'QA & Compliance Agent',
        description:
          'Samples support calls, shipments, or SOP logs daily and flags policy misses before they become customer issues.',
        tools: ['Zendesk', 'Notion', 'Slack'],
        asksPersonWhen: 'A compliance rule is breached.',
        sketch: {
          id: 'qa-auditor',
          title: 'QA & Compliance Agent',
          promptMatch: 'Audit daily tickets and logs against SOPs',
          trigger: 'Runs nightly on the last 24 hours of activity.',
          handsOffWhen: 'Never edits records; produces a QA scorecard.',
          steps: [
            'Reviews closed tickets and call transcripts',
            'Scores adherence to your SOP checklist',
            'Surfaces coaching examples and policy gaps',
            'Sends digest to team leads',
          ],
          connectsTo: ['Zendesk', 'Notion', 'Slack'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
    ],
  },
  {
    id: 'finance',
    number: '04',
    label: 'Finance',
    agents: [
      {
        id: 'invoice-processor',
        name: 'Invoice Processor',
        description:
          'Reads incoming vendor PDFs, matches every line item to purchase orders, and queues clean bills for approval.',
        tools: ['Email', 'Accounting', 'Sheets'],
        asksPersonWhen: "Amounts don't match, or the vendor is new.",
        sketch: AGENT_SKETCHES.invoice,
      },
      {
        id: 'ar-collector',
        name: 'AR Follow-up Agent',
        description:
          'Tracks overdue invoices, drafts polite context-aware reminders, and updates payment status when wires clear.',
        tools: ['Stripe', 'QuickBooks', 'Gmail'],
        asksPersonWhen: 'An invoice is > 30 days overdue or disputed.',
        sketch: {
          id: 'ar-collector',
          title: 'AR Follow-up Agent',
          promptMatch: 'Follow up on overdue customer invoices',
          trigger: 'An invoice passes its due date by 3 days.',
          handsOffWhen: 'Customer replies with a billing dispute.',
          steps: [
            'Checks Stripe and bank feed to confirm unpaid status',
            'Drafts a polite reminder with payment link attached',
            'Logs follow-up date and response in accounting',
            'Escalates disputed accounts to Finance Lead',
          ],
          connectsTo: ['Stripe', 'QuickBooks', 'Gmail'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
      {
        id: 'expense-reconciler',
        name: 'Expense Reconciler',
        description:
          'Matches card receipts to monthly statements, categorizes spend, and pings employees for missing receipts.',
        tools: ['Ramp', 'NetSuite', 'Slack'],
        asksPersonWhen: 'A charge exceeds policy limits or lacks a receipt.',
        sketch: {
          id: 'expense-reconciler',
          title: 'Expense Reconciler',
          promptMatch: 'Reconcile monthly corporate card receipts',
          trigger: 'New card transaction settles without a receipt.',
          handsOffWhen: 'Out-of-policy spend requires manager sign-off.',
          steps: [
            'Matches incoming email receipts to card transactions',
            'Applies GL codes based on historical vendor rules',
            'DMs cardholders in Slack for missing receipts',
            'Prepares month-end close summary',
          ],
          connectsTo: ['Ramp', 'NetSuite', 'Slack'],
          whereToStart: 'A Build, from $6,000 fixed. We confirm scope on a free call.',
        },
      },
    ],
  },
];

export interface WatchScenario {
  id: string;
  headline: string;
  subtext: string;
  agentLabel: string;
  trigger: string;
  steps: { text: string; meta: string; status: 'done' | 'review' }[];
}

export const WATCH_SCENARIOS: WatchScenario[] = [
  {
    id: 'lead',
    headline: 'A lead comes in at 11pm',
    subtext: 'The agent researches the company, scores it, and has a reply waiting for approval before anyone wakes up.',
    agentLabel: 'sales-agent',
    trigger: 'New inbound lead from the website form: Head of Ops at a 120-person logistics company.',
    steps: [
      { text: 'Researched the company', meta: 'website + LinkedIn', status: 'done' },
      { text: 'Scored against your ideal customer', meta: 'strong fit (94/100)', status: 'done' },
      { text: 'Drafted personalized reply & booked link', meta: 'waiting in #sales-approvals', status: 'review' },
    ],
  },
  {
    id: 'refund',
    headline: '"Where is my refund?"',
    subtext: 'The agent checks Stripe, verifies your return policy, and escalates only if the amount exceeds your limit.',
    agentLabel: 'support-agent',
    trigger: 'Zendesk Ticket #4912: "Order #8821 was returned 6 days ago, still no refund on my card."',
    steps: [
      { text: 'Verified warehouse return scan', meta: 'Shopify + ShipBob', status: 'done' },
      { text: 'Checked refund policy ($185 > $50 auto-cap)', meta: 'policy rule triggered', status: 'done' },
      { text: 'Queued 1-click refund approval', meta: 'Slack #support-escalations', status: 'review' },
    ],
  },
  {
    id: 'invoice',
    headline: "An invoice doesn't match",
    subtext: 'Line items are extracted, matched against the PO, and only variances are routed to your controller.',
    agentLabel: 'finance-agent',
    trigger: 'Vendor PDF received: FreightCo Invoice #9041 ($14,200 vs PO #4419 $12,800).',
    steps: [
      { text: 'Extracted 18 line items from PDF', meta: '99.7% OCR confidence', status: 'done' },
      { text: 'Detected +$1,400 fuel surcharge variance', meta: 'NetSuite PO #4419', status: 'done' },
      { text: 'Held payment & alerted controller', meta: 'Slack #ap-exceptions', status: 'review' },
    ],
  },
];

export const CONTROL_MODES = [
  {
    id: 'strict',
    title: 'Approval Required',
    subtitle: 'Drafts every action, waits for you',
    policy: [
      { action: 'Answer order-status questions', rule: 'ASKS YOU FIRST', tone: 'amber' },
      { action: 'Update a shipping address', rule: 'ASKS YOU FIRST', tone: 'amber' },
      { action: 'Refund under $50', rule: 'ASKS YOU FIRST', tone: 'amber' },
      { action: 'Refund over $50', rule: 'HUMANS ONLY', tone: 'muted' },
      { action: 'Close an account', rule: 'HUMANS ONLY', tone: 'muted' },
    ],
  },
  {
    id: 'balanced',
    title: 'Routine runs, risky asks',
    subtitle: 'Best for most production teams',
    policy: [
      { action: 'Answer order-status questions', rule: 'AGENT DOES IT', tone: 'orange' },
      { action: 'Update a shipping address', rule: 'AGENT DOES IT', tone: 'orange' },
      { action: 'Refund under $50', rule: 'ASKS YOU FIRST', tone: 'amber' },
      { action: 'Refund over $50', rule: 'ASKS YOU FIRST', tone: 'amber' },
      { action: 'Close an account', rule: 'HUMANS ONLY', tone: 'muted' },
    ],
  },
  {
    id: 'autopilot',
    title: 'Autopilot',
    subtitle: 'Acts within guardrails',
    policy: [
      { action: 'Answer order-status questions', rule: 'AGENT DOES IT', tone: 'orange' },
      { action: 'Update a shipping address', rule: 'AGENT DOES IT', tone: 'orange' },
      { action: 'Refund under $50', rule: 'AGENT DOES IT', tone: 'orange' },
      { action: 'Refund over $50', rule: 'ASKS YOU FIRST', tone: 'amber' },
      { action: 'Close an account', rule: 'HUMANS ONLY', tone: 'muted' },
    ],
  },
];

export const PRICING_PLANS = [
  {
    id: 'audit',
    name: 'Audit',
    subtitle: 'Map the highest-ROI workflows first.',
    price: '$1,500',
    unit: 'one-time',
    cta: 'Start with an audit',
    highlighted: false,
    rows: [
      { label: 'YOU GET', value: 'Automations ranked by payback, a technical plan and a fixed build quote.' },
      { label: 'CREDIT', value: '100% of the audit fee applies to your build.' },
      { label: 'NO STRINGS', value: 'The plan is yours to keep, even if you build elsewhere.' },
    ],
  },
  {
    id: 'build',
    name: 'Build',
    badge: 'MOST TEAMS START HERE',
    subtitle: 'One production agent, shipped.',
    pricePrefix: 'from',
    price: '$6,000',
    unit: 'per agent',
    cta: 'Book a build call',
    highlighted: true,
    rows: [
      { label: 'SCOPE', value: 'One workflow, connected to up to four of your tools.' },
      { label: 'TIMELINE', value: 'About four weeks, with a demo every week.' },
      { label: 'YOU GET', value: 'A live agent, approval flows, a test suite from your cases, and full code handover.' },
      { label: 'TUNING', value: '30 days of adjustments after launch, included.' },
      { label: 'GUARANTEE', value: 'If it misses the metric we agreed, we keep working at no extra cost until it passes.' },
    ],
  },
  {
    id: 'run',
    name: 'Run',
    subtitle: 'We keep it working and improving.',
    price: '$1,500',
    unit: 'per month',
    cta: 'Talk to us',
    highlighted: false,
    rows: [
      { label: 'SCOPE', value: 'Monitoring, alerts and fixes when models or APIs change.' },
      { label: 'CADENCE', value: 'A performance report every month. Small change requests included.' },
      { label: 'UPGRADES', value: 'Prompt and model upgrades as better options ship.' },
      { label: 'USAGE', value: 'Model and API costs are billed to your own accounts. No markup.' },
      { label: 'TERMS', value: 'Pause or cancel anytime.' },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Why fixed-price builds instead of hourly consulting?',
    a: 'Hourly agencies get paid more when things take longer. We scope one clear workflow, agree on the accuracy metric upfront, and ship it for a fixed price in about four weeks.',
  },
  {
    q: 'Do we own the code and prompts?',
    a: 'Yes. Everything is built inside your accounts and repositories with full code handover. Model and API usage is billed directly to your own accounts with zero markup.',
  },
  {
    q: 'How do you keep an agent from doing something embarrassing?',
    a: 'Every action has an explicit policy tier: Agent Does It, Asks You First (via 1-click Slack approval), or Humans Only. Plus, we test against your real historical cases before launch.',
  },
  {
    q: 'What if we are not sure our workflow is worth automating?',
    a: 'Take our 60-second fit test or book a 30-minute free fit call. If the math is thin, we will tell you straight on the call.',
  },
];
