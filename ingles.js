// Versión en inglés. CONTENIDO_EN: textos que se editan en el panel, por id. UI_EN: textos fijos de la web.
const CONTENIDO_EN = {
  portada: {
    titulo: 'Start your business and help your company grow',
    texto: 'Accounting and tax solutions for entrepreneurs, companies and professionals who want financial stability and compliance in the United States.',
    boton: 'Book a free consultation', fotoAlt: 'Cristina Pirela',
    cita: 'My purpose is to give you clear, effective and personalized legal and accounting solutions, so you can move forward with confidence at every step.'
  },
  situaciones: {
    t1: { texto: 'I want to open an LLC', detalle: 'Registration, EIN and bank account, even if you live outside the U.S.' },
    t2: { texto: 'I got a letter from the IRS', detalle: 'We read it with you and tell you what to answer and by when.' },
    t3: { texto: 'I didn’t file on time', detalle: 'You can still catch up and stop the penalties from growing.' },
    t4: { texto: 'I sold a property and I’m a foreign owner', detalle: 'We review the FIRPTA withholding and what you can get back.' },
    t5: { texto: 'My business has employees', detalle: 'Payroll, licenses and sales tax, all up to date.' },
    t6: { texto: 'My books are behind', detalle: 'We organize your records and get your monthly accounting going again.' }
  },
  servicios: {
    s1: {
      nombre: 'Companies', resumen: 'Open, renew and keep your LLC or corporation in order.',
      puntos: 'Company formation in the U.S.: LLC, S-Corp and C-Corp\nRenewals: licenses, permits and paperwork\nBusiness ownership management\nOperating agreements\nCorporate book\nStock certificates\nAmendments and changes\nTransfer of shares',
      pasos: 'Registration: We register your company in the United States.\nOperating agreement: The rules between partners, in writing.\nEIN: Your employer identification number.\nState: State registration and chamber of commerce.\nBank account: The resolution you need to open it.',
      documentos: 'Passport or valid ID for each partner\nTwo or three possible company names\nAddress of each partner\nOwnership percentage of each one\nShort description of the business',
      dudas: 'Can I open an LLC if I don’t live in the United States?\nYes. You don’t need to be a resident or a citizen to own an LLC. Some steps change, such as how you apply for the EIN.\n\nWhat does a foreign-owned single-member LLC file?\nIn general it must file Form 5472 every year with a pro forma Form 1120, even if it owes no tax. The penalty for not filing starts at $25,000.\n\nLLC or corporation?\nIt depends on how many partners there are, where they live and how you want to share the profits. We go over it in the free consultation.'
    },
    s2: {
      nombre: 'Business support', resumen: 'Your day-to-day operations, taken care of.',
      puntos: 'Payroll maintenance and payments\nLicenses and permits\nSales tax\nCommercial services\nVirtual office and mail service\nManager service\nHelp opening bank accounts\nBusiness plans',
      pasos: 'Review: We look at what you have, what’s missing and what’s about to expire.\nPlan: We agree on which tasks we take on.\nPaperwork: We handle licenses, registrations and enrollments.\nFollow-up: We keep payments and due dates on track.',
      documentos: 'Company registration documents\nEIN letter\nCurrent licenses and permits\nList of employees and contractors\nSales by state for recent months',
      dudas: 'When do I have to collect sales tax?\nWhen your business has a presence or enough sales in a state that taxes what you sell. Each state sets its own rules.\n\nWhat is a virtual office for?\nTo have a business address and receive mail without renting a space.\n\nIs a contractor the same as an employee?\nNo. The difference depends on how much control you have over the work, and it changes which taxes you withhold and which forms you provide.'
    },
    s3: {
      nombre: 'Taxes', resumen: 'Tax returns for residents, nonresidents and companies.',
      puntos: 'Business returns: LLCs and corporations\nResidents, nonresidents and foreign entities\nFIRPTA: foreign owners of U.S. property\nITIN applications\nEIN applications',
      pasos: 'Consultation: You tell us your case and we tell you what you need to file.\nDocuments: We gather what’s needed with a clear list.\nPreparation: We prepare the return and review it with you.\nFiling: We submit it and confirm that the IRS accepted it.',
      documentos: 'ID and Social Security number or ITIN\nW-2 and 1099 forms you received\nLast year’s tax return\nRecords of expenses and estimated payments\nIRS letters, if you received any',
      dudas: 'What do I do if I got a letter from the IRS?\nDon’t ignore it. Check the notice number, the year and the deadline to respond, and bring it to your consultation.\n\nWhat is FIRPTA?\nIt’s the withholding that applies when a foreign person sells property in the United States. It can be higher than the actual tax, and you claim the difference when you file.\n\nCan I file without a Social Security number?\nYes, with an ITIN. You apply for it with Form W-7, usually together with your return.'
    },
    s4: {
      nombre: 'Accounting', resumen: 'Your numbers up to date, every month and every year.',
      puntos: 'Monthly and annual accounting: analysis, bookkeeping and financial statements\nPayroll: wages, deductions and tax compliance\nAccounting audits\nSales tax: calculation and filing',
      pasos: 'Assessment: We review the state of your records.\nCatch-up: We organize the pending months.\nMonthly close: We record and reconcile your accounts.\nReports: You get your financial statements, explained.',
      documentos: 'Bank and card statements\nInvoices issued and received\nPayroll records\nRead-only access to your accounting software, if you use any\nThe company’s latest tax return',
      dudas: 'Can you catch up on past years?\nYes. First we see how many months are missing and which documents you still have.\n\nDo I need to change my accounting software?\nWe look at it during the assessment. If yours works, we keep it.\n\nHow often do I get reports?\nAccounting can be monthly or annual. Monthly lets you correct things in time.'
    },
    s5: {
      nombre: 'Immigration paperwork', resumen: 'Guidance and support with your documents.',
      puntos: 'Guidance with visa and residence permit paperwork\nImmigration document management and review',
      pasos: 'Conversation: You tell us which process you’re going through.\nReview: We check which documents you have and which are missing.\nOrganization: We put your financial and personal documents in order.',
      documentos: 'Passport\nCurrent visa or permit, if you have one\nTax returns from recent years\nLetters received from immigration',
      dudas: 'Do you give immigration legal advice?\nNo. We help you with the paperwork. Legal advice must come from an attorney or an accredited representative.\n\nDo my taxes affect an immigration process?\nMany processes ask for tax returns from previous years, so it helps to have them in order.'
    }
  },
  fechas: {
    f1: { nombre: 'Fourth estimated payment for 2026', quien: 'Individuals and self-employed' },
    f2: { nombre: 'W-2 and 1099-NEC due', quien: 'Companies with employees or contractors' },
    f3: { nombre: 'Partnership and S-Corp returns', quien: 'Forms 1065 and 1120-S' },
    f4: { nombre: 'Individual and C-Corp returns', quien: 'Forms 1040 and 1120, or an extension' },
    f5: { nombre: 'Florida annual report', quien: 'Florida LLCs and corporations' }
  },
  blog: {
    b9: {
      categoria: 'Companies and LLCs', titulo: 'Do you have 1099s to report? You have until February 1, 2027', texto: 'The minimum amount changed this year. See who needs one from you, by what date, and what you need to gather.',
      cuerpo: `If your business paid a contractor, a service provider or your landlord in 2026, you may need to issue a Form 1099. The minimum amount changed this year, and the 1099-NEC is due on **Monday, February 1, 2027**.

## What changed under the new law
For payments made in 2026, you have to report once you paid **$2,000 or more in the year** to the same person or business. It used to start at $600.

| Payments made through 2025 | Reported from $600 |
| Payments made in 2026 | Reported from $2,000 |

Everything paid during the year is added up. Three payments of $700 to the same person make $2,100, and those are reported. From 2027 on, the amount may be adjusted for inflation.

## Which form applies to you
- **1099-NEC:** services from people who aren’t your employees, such as contractors, designers, drivers, repair technicians or attorneys for their fees.
- **1099-MISC:** rent for a shop or office, prizes and other payments. Some have a different minimum; royalties, for example, are reported from $10.

## When you don’t need to issue one
- Personal payments that aren’t for your business.
- Payments made by card or through a third-party payment network. The company that processes the payment reports those on Form 1099-K.
- Most payments to corporations. Legal and medical services are reported. If you paid an LLC, check its W-9 to see how it is taxed.

## Dates to write down
| February 1, 2027 | **1099-NEC:** give the contractor their copy and file it with the IRS |
| February 1, 2027 | **1099-MISC:** give a copy to the person who was paid, in most cases |
| March 1, 2027 | **1099-MISC:** file it with the IRS on paper |
| March 31, 2027 | **1099-MISC:** file it with the IRS electronically |

If you have to file 10 or more information returns in total, counting W-2s too, you must file electronically.

## What it costs to file late
The IRS charges the penalty for each form:

| Up to 30 days late | $60 |
| From 31 days late to August 1 | $130 |
| After August 1 or never filed | $340 |
| Intentional disregard | From $690, with no annual cap |

## What you need to gather
- The **W-9** from each contractor, with their legal name, address and identification number. Ask for it now; it’s usually what takes longest.
- The total you paid each one in 2026 and how you paid.
- Your business’s legal name, address and EIN.

If a contractor doesn’t give you their identification number, you may have to withhold 24% of their payments and send it to the IRS.

## What if you received the payments?
Even if you were paid less than $2,000 and don’t get a 1099, **you still report that income**.

## Not sure who needs a 1099 from you?
Write to me and we’ll talk. We’ll go over your 2026 payments and prepare your forms on time.

[whatsapp] Write to me and let’s talk

[nota] General information based on IRS publications consulted in December 2026. It does not replace advice about your particular case.`
    },
    b8: {
      categoria: 'Tax returns', titulo: 'What documents to gather for your 2026 taxes', texto: 'Use this list to know what to keep and what changed this year. Getting organized now helps you avoid mistakes, delays and missed deductions.',
      cuerpo: `The 2026 return is filed in 2027, and the deadline is **April 15, 2027**. If you gather your documents now, you avoid mistakes, refund delays and missed deductions. Use this list to know what to keep and what changed this year.

## 1. Your details and your family’s
- Photo ID for you and your spouse.
- Social Security number or ITIN for each person on the return.
- A copy of your 2025 return.
- Bank routing and account numbers. The IRS is phasing out paper refund checks, so direct deposit will be the usual way to receive it.
- Your IP PIN, if the IRS assigned you one.

**If you use an ITIN:** check that it’s still valid. If you didn’t use it on a federal return for 2023, 2024 or 2025, it expires on December 31, 2026 and you’ll have to renew it to file.

**If you have children:** to claim the Child Tax Credit, each child needs their own Social Security number. A child with an ITIN doesn’t qualify for that credit.

## 2. Proof of income
- **W-2** from each job, including part-time ones.
- **1099-NEC** if you worked for yourself.
- **1099-K** from payment apps and platforms.
- **1099-INT, 1099-DIV and 1099-B** from banks and investments.
- **1099-G** for unemployment, **1099-R** for retirement withdrawals and **SSA-1099** for Social Security.
- **K-1** if you’re a member of an LLC or a shareholder in an S-Corp.
- Rent you collected and cryptocurrency records.

**Important change:** for payments made in 2026, whoever hired you must issue a 1099-NEC from $2,000; it used to be from $600. You may not receive the form, but **you still report that income**. Keep your deposit records and invoices.

## 3. If you own a business or work for yourself
- Profit and loss statement for the year, or a breakdown of income and expenses.
- Bank and card statements for the business.
- Receipts for expenses, advertising, insurance, tools and equipment.
- Mileage log with date, destination and purpose.
- The 1099s you issued to your contractors.
- Proof of estimated payments. The last one for 2026 is due on **January 15, 2027**.

## 4. Deductions you need to back up in 2026
- **Tips:** up to $25,000. Look for code **TP** in box 12 of your W-2.
- **Overtime:** up to $12,500, or $25,000 on a joint return. Look for code **TT** in the same box.
- **Interest on a new car loan:** up to $10,000. You need the VIN and proof of the interest. The car must be for personal use, bought after 2024 and have its final assembly in the U.S.
- **People aged 65 or older:** an additional $6,000 for each person who qualifies.
- **Cash donations:** up to $1,000, or $2,000 on a joint return, even if you take the standard deduction. Keep the receipt from the organization.

The first four are reduced depending on your income. For tips, overtime and the deduction for people 65 or older, you need a valid Social Security number and, if you’re married, you must file jointly.

## 5. Other documents people often miss
- **1095-A**, if you had Marketplace insurance. Don’t file your return without this form. From 2026 there is no longer a cap on what you may have to pay back if you received too much help.
- **1098** for mortgage interest, and property tax receipts.
- Child care payments, with the provider’s name, address and identification number.
- **1098-T** for tuition and **1098-E** for student loans.
- Letters you’ve received from the IRS or your state.

## Dates to write down
| January 15, 2027 | Last estimated payment for 2026 |
| February 1, 2027 | Deadline for you to be given your W-2 and most 1099-NECs |
| April 15, 2027 | File, pay or request the extension |
| October 15, 2027 | File, if you requested the extension |

The extension gives you more time to **file**, not to **pay**.

## Missing a document, or not sure if you qualify?
Write to me and we’ll talk. We’ll review your case and I’ll tell you exactly what you need.

[whatsapp] Write to me and let’s talk

[nota] General information based on IRS publications consulted in December 2026. It does not replace advice about your particular case.`
    },
    b7: {
      categoria: 'Companies and LLCs', titulo: 'LLC myths and facts: everything you should know', texto: 'An LLC can protect your home and your savings, but only if you run it well. These are the seven myths we hear most.',
      cuerpo: `The LLC is the type of company many entrepreneurs choose in the United States. It’s flexible and it separates your assets from the business. There are also mistaken ideas about it that turn out to be expensive.

## Myth 1: I need to be a citizen or resident
No. A foreign person can own an LLC. Some steps change, such as how you apply for the EIN, and there are extra reporting duties with the IRS.

## Myth 2: if I’m the only owner, I don’t need an operating agreement
You should always have one. It’s the document that shows that you and the company are separate, and banks usually ask for it.

## Myth 3: LLCs don’t pay taxes
By default, profits pass through to the owners’ tax returns, and the tax is paid there. Some states also charge their own taxes or annual fees.

## Myth 4: I can use my Social Security number instead of an EIN
Sometimes you can, but you need an EIN to hire employees, and banks usually require it to open a business account.

## Myth 5: opening an LLC lowers my taxes
Not automatically. What it gives you is the option to choose how you’re taxed. Whether the S-Corp option suits you depends on your profits and your situation.

## Myth 6: it’s hard to maintain
It’s simpler than a corporation, but it takes consistency:

- Clear records of income and expenses
- A bank account used only for the company
- The state annual report, due May 1 in Florida

## Myth 7: it protects me in any situation
The protection has limits. Above all, it depends on how you run the company.

[diagrama-llc]

You’re also exposed if you sign a loan as a personal guarantor or cause harm through your own negligence.

> Keeping your finances separate, meeting state requirements and documenting decisions is what keeps the protection standing.`
    },
    b1: {
      categoria: 'Letters and penalties', titulo: 'Didn’t file your taxes on time? Here’s what you can do right now', texto: 'You missed the deadline, and it’s not the end of the world. The sooner you file, the less you pay.',
      cuerpo: `The penalty for not filing grows every month. That’s why the first goal is to file, even if you can’t pay yet.

## File even if you can’t pay
The failure-to-file penalty is 5% of the unpaid tax for each month or part of a month, up to 25%. The failure-to-pay penalty is 0.5% per month. Filing stops the more expensive of the two.

## Ask for a payment plan
The IRS lets you pay in installments, and many people can apply online. Interest keeps running, but the failure-to-pay penalty goes down while the plan is active.

## Ask for penalty relief
There are two common ways:

- First time: if you complied in previous years, you can ask for first-time penalty relief.
- Reasonable cause: an illness, a natural disaster or another situation beyond your control, with documents to support it.

## Check whether your area has an extension
When there’s a disaster declaration, the IRS usually extends deadlines in the affected counties. The lists change every year, so check the current one before assuming you’re late.

## If you’re owed money, don’t lose it
If you were due a refund, there’s normally no penalty for filing late. But you have three years to claim it. Refunds for 2023 generally expire in April 2027.

## What to do this week
- Gather your income for the year: W-2s, 1099s and business records.
- Look for any letter the IRS sent you.
- Book a consultation and file as soon as possible.

> If you already received a notice, look at the deadline to respond. It’s different from the filing deadline.`
    },
    b3: {
      categoria: 'Tax returns', titulo: 'Tax checklist: everything to have ready before you file', texto: 'The documents you need and how to organize them, so filing is a task and not a problem.',
      cuerpo: `Almost every delay starts the same way: a document is missing. This is the list to complete before your appointment.

## Your income
- W-2 if you worked as an employee
- 1099-NEC, 1099-K and 1099-MISC if you worked for yourself
- 1099-INT, 1099-DIV and 1099-B for interest, dividends and investments
- Income from rentals and property sales

Payments to contractors made in 2026 are reported on Form 1099-NEC starting at $2,000, not $600 as before. Even if you don’t receive the form, you still report the income.

## Your expenses and credits
- Home office, vehicle, supplies and business equipment
- Mortgage interest, donations and medical expenses
- Tuition and education expenses
- Care for children or dependents

## If you have cryptocurrency
Sales and exchanges are listed on Form 8949. The most common mistake is forgetting trades on platforms in other countries. Download your full history.

## If you have an S-Corp
Owners who work in the company must be paid a reasonable salary through payroll. If there were profits and no payroll, it’s best to correct it before filing.

## How to organize it all
- Scan each document and save it in the cloud.
- Use folders by type: income, expenses, credits.
- Put a name and year on every file.
- Review your books every three months.

> We have this list as a PDF. You can download it at the end of the page.`
    },
    b4: {
      categoria: 'Tax savings', titulo: 'Tax deductions and credits you shouldn’t miss', texto: 'What you can claim on your 2026 return, and which benefits no longer exist.',
      cuerpo: `A deduction lowers the income you’re taxed on. A credit lowers the tax itself. Both require records.

## Child tax credit
For 2026 it’s up to $2,200 per qualifying child, of which up to $1,700 can be refunded even if you owe no tax. There are income limits and Social Security number requirements.

## Earned income tax credit
It’s designed for low and moderate incomes. In 2026 the limit goes from $19,540, for a single person without children, to $70,244, for a married couple filing jointly with three or more children.

## Child and dependent care
If you paid someone to care for your child or a family member while you worked or looked for work, part of it may become a credit.

## Education
The American opportunity credit reaches $2,500 per student. The lifetime learning credit reaches $2,000 per return.

## Medical expenses
If you itemize deductions, you can deduct the part that exceeds 7.5% of your adjusted gross income.

## Energy improvements: not anymore
The credits for solar panels and home efficiency improvements ended for installations completed after December 31, 2025. If you have an unused balance from the 2025 solar credit, ask us how to use it.

## How to prepare
- Keep invoices, contracts and proof of payment.
- Review your situation before the year ends.
- Ask what changed each season: the amounts are adjusted almost every year.`
    },
    b2: {
      categoria: 'Tax returns', titulo: 'You filed your taxes… now what?', texto: 'Five steps after sending your return to avoid surprises.',
      cuerpo: `Sending your return isn’t the last step. Spend half an hour on this and you’ll save yourself trouble next year.

## 1. Keep a full copy
Keep your return and its records for at least three years. You’ll need them for loans, for immigration paperwork and to answer the IRS.

## 2. Confirm that the IRS accepted it
Sent doesn’t mean accepted. If you filed electronically, you should have a confirmation. If it was rejected, it counts as not filed until you correct it.

## 3. Track your refund
Use the “Where’s My Refund?” tool on the IRS website. Most arrive in about 21 days if you filed online. If it takes longer, there may be a review or a detail to clarify.

## 4. Keep up with your payment plan
If you owe money, respect the agreed dates. If you can’t pay one month, let them know before you miss it: there are more options before than after.

## 5. Prepare for next year
- Review income and expenses every month.
- Adjust your withholding if you owed a lot or got too much back.
- If you work for yourself, calculate the estimated payments for each quarter.

> Found a mistake after sending it? You correct it with Form 1040-X.`
    },
    b6: {
      categoria: 'Letters and penalties', titulo: 'Deadlines and what happens if you don’t file your taxes on time', texto: 'The 2027 dates, what a delay costs and how to avoid it.',
      cuerpo: `The tax calendar has few dates, but each one counts. These are the ones that affect most people.

## The 2027 dates
- March 15: partnerships and S-Corps.
- April 15: individual returns and C-Corps.
- June 15: citizens and residents who live abroad.
- October 15: people who asked for an extension on their individual return.

## An extension doesn’t postpone payment
It gives you more time to file, not to pay. If you expect to owe, pay an estimate before April 15.

## What a delay costs
- Not filing: 5% of the unpaid tax per month, up to 25%.
- Not paying: 0.5% per month, up to 25%.
- Interest: calculated daily on what you owe.

When both penalties apply in the same month, they add up to 5%, not 5.5%. For example, someone who owes $10,000 and files one month late without paying builds up about $500 in penalties, plus interest.

## If the debt goes on
The IRS sends several notices before it acts. If there’s no answer, it can take part of your wages, levy accounts or file a lien on your property.

## How to avoid it
- Keep your records up to date all year.
- Ask for an extension before April 15 if you won’t make it.
- Pay what you can and request a plan for the rest.`
    },
    b5: {
      categoria: 'Companies and LLCs', titulo: 'BOIR: your U.S. company no longer has to file it', texto: 'The rule changed in 2026. Here’s who still has to report.',
      cuerpo: `During 2024 and 2025 millions of companies got ready to report who their owners were. For most of them, that duty no longer exists.

## What changed
In August 2026, FinCEN published the final rule. Companies created in the United States and their owners are exempt from filing the beneficial ownership information report, known as BOIR.

## Who still has to file
Companies created in another country that registered to do business in a U.S. state, unless they have an exemption. They report on their foreign owners.

## My LLC is from Florida and I’m a foreigner
What counts is where the company was created. A Florida LLC is a U.S. company, even if its owner lives abroad.

## Watch out for scams
- Filing the report with FinCEN is free.
- Be wary of letters and emails demanding an urgent payment for the BOIR.
- Banks can still ask for owner information when you open an account. That’s a separate requirement.`
    }
  },
  lista: {
    titulo: 'Documents for your tax return',
    texto: 'Check off what you already have and bring the rest to your consultation. Not every document applies to your case.',
    grupos: `## Personal information
- Valid ID
- Social Security number or ITIN for each person on the return
- Last year’s tax return
- Bank account details for your refund

## Income
- W-2 from each job
- 1099-NEC, 1099-K and 1099-MISC
- 1099-INT, 1099-DIV and 1099-B
- Rental income and expenses
- Cryptocurrency transaction history

## Expenses and credits
- Mortgage interest and property taxes
- Medical expenses you paid yourself
- Donations with receipts
- College tuition, Form 1098-T
- Child care payments, with the provider’s details

## If you have a business
- Profit and loss statement
- Company bank statements
- Vehicle mileage
- Estimated payments made during the year
- Payroll and 1099s given to contractors

## If you have IRS letters
- Every page of the notice and its dated envelope`
  },
  preguntas: {
    q1: { pregunta: 'Can I set up an LLC in the United States?', respuesta: 'Yes. It’s an accessible process for many entrepreneurs, and it can help you build a business credit history and expand your projects. Before you start, it’s a good idea to look at what it means for your case and which rules apply.' },
    q2: { pregunta: 'What tax responsibilities does an LLC have?', respuesta: 'Filing annual reports and federal, state and local returns; paying income taxes according to whether it has one or several members; renewing with the state every year and, if there are employees, withholding and reporting their taxes.' },
    q3: { pregunta: 'What do I do after opening my LLC?', respuesta: 'Get your EIN, open a business bank account, register in each state where you operate, meet state requirements, set up your accounting, apply for licenses and get business insurance.' },
    q4: { pregunta: 'Can I get a business address and a bank account?', respuesta: 'Yes! When you set up your LLC you can get a business address in the United States. We also guide you through opening a bank account safely.' },
    q5: { pregunta: 'What types of companies can I set up?', respuesta: 'LLCs, with personal asset protection and tax flexibility; C-Corps and S-Corps, with separate assets and more credibility; and other entities, such as partnerships and sole proprietorships.' }
  }
};
const UI_EN = {
  'Inicio': 'Home',
  'Servicios': 'Services',
  'Nosotros': 'About',
  'Contacto': 'Contact',
  'Menú': 'Menu',
  'Principal': 'Main',
  'CPirela Taxes & Consulting, inicio': 'CPirela Taxes & Consulting, home',
  'Consulta gratis': 'Free consultation',
  'Escribir por WhatsApp': 'Message on WhatsApp',
  'Una mujer habla por teléfono mientras lee una carta': 'A woman talks on the phone while reading a letter',
  '¿Cuál es tu situación?': 'What’s your situation?',
  'Elige la que más se parece a la tuya y te llevamos al servicio que la resuelve.': 'Pick the one closest to yours and we’ll take you to the service that solves it.',
  '¿Con qué te ayudamos?': 'How can we help?',
  'Así empiezas': 'How to get started',
  'Reserva 30 minutos gratis\nCuéntale tu caso a Cristina por Google Meet\nSal con los siguientes pasos claros': 'Book 30 free minutes\nTell Cristina about your case on Google Meet\nLeave with clear next steps',
  'Elegir día y hora': 'Choose a day and time',
  'Ver pasos y documentos': 'See steps and documents',
  'Tu LLC, del registro a la cuenta bancaria': 'Your LLC, from registration to bank account',
  'Esto es lo que incluye el servicio de apertura.': 'This is what the formation service includes.',
  'Cristina Pirela con traje beige': 'Cristina Pirela in a beige suit',
  'Cristina Pirela con traje negro': 'Cristina Pirela in a black suit',
  'casos': 'cases',
  'clientes': 'clients',
  'consultas': 'consultations',
  'Próximas fechas fiscales': 'Upcoming tax dates',
  'Escríbenos con tiempo y llegamos juntos.': 'Contact us early and we’ll make it together.',
  'Hoy': 'Today',
  'Mañana': 'Tomorrow',
  'Faltan {n} días': '{n} days left',
  '{n} min de lectura': '{n} min read',
  'Aprende antes de declarar': 'Learn before you file',
  'Ver todos los artículos': 'See all articles',
  'Temas': 'Topics',
  'Todos': 'All',
  'Leer el artículo': 'Read the article',
  'Pronto publicaremos nuevas guías.': 'New guides coming soon.',
  'Tu negocio': 'Your business',
  'Deudas y': 'Debts and',
  'demandas': 'lawsuits',
  'Tu patrimonio': 'Your assets',
  'Casa, ahorros,': 'Home, savings,',
  'vehículo': 'vehicle',
  'Tu LLC': 'Your LLC',
  'LLC bien administrada': 'Well-run LLC',
  'La LLC actúa como un muro: las deudas del negocio no llegan a tu patrimonio personal.': 'The LLC works like a wall: business debts don’t reach your personal assets.',
  'Cuenta bancaria solo para la empresa': 'Bank account used only for the company',
  'Acuerdo operativo firmado': 'Signed operating agreement',
  'Informe anual y licencias al día': 'Annual report and licenses up to date',
  'LLC mal administrada': 'Poorly run LLC',
  'El muro de la LLC está roto: las deudas del negocio alcanzan tu patrimonio personal.': 'The LLC wall is broken: business debts reach your personal assets.',
  'Pagas gastos personales con la empresa': 'You pay personal expenses from the company',
  'No hay contrato ni registros': 'No agreement and no records',
  'Trámites del estado vencidos': 'Overdue state filings',
  'Protección de activos: la misma empresa, dos resultados.': 'Asset protection: the same company, two outcomes.',
  'Artículo no disponible': 'Article not available',
  'Volver al blog': 'Back to the blog',
  'Por {n}': 'By {n}',
  'Actualizado el {f}': 'Updated {f}',
  'En este artículo': 'In this article',
  'Esta guía es informativa. Tu caso puede tener detalles que cambien la respuesta.': 'This guide is for information only. Your case may have details that change the answer.',
  'Consultar mi caso gratis': 'Discuss my case for free',
  'Sigue leyendo': 'Keep reading',
  'Un correo antes de cada fecha fiscal': 'An email before each tax date',
  'Recordatorios y guías cortas en español. Puedes darte de baja cuando quieras.': 'Reminders and short guides. You can unsubscribe whenever you want.',
  'Tu correo': 'Your email',
  'Suscribirme': 'Subscribe',
  'Versión de muestra: todavía no se envían correos.': 'Sample version: emails are not being sent yet.',
  'Descargar en PDF': 'Download PDF',
  'Ver la lista completa': 'See the full list',
  'No envíes estos documentos por correo ni por WhatsApp. En la consulta te indicamos cómo entregarlos de forma segura.': 'Don’t send these documents by email or WhatsApp. In your consultation we’ll tell you how to deliver them safely.',
  'Consultas comunes': 'Common questions',
  '¿No ves tu pregunta?': 'Don’t see your question?',
  'Escríbele a Cristina y cuéntale tu caso. La primera consulta es gratis.': 'Write to Cristina about your case. The first consultation is free.',
  'Preguntar por WhatsApp': 'Ask on WhatsApp',
  'Cristina Pirela con chaqueta marrón': 'Cristina Pirela in a brown jacket',
  'Servicio no disponible': 'Service not available',
  'Ver todos los servicios': 'See all services',
  'Todos los servicios': 'All services',
  'Consultar gratis': 'Free consultation',
  'Qué incluye': 'What’s included',
  'Qué documentos necesitas': 'Documents you’ll need',
  'Si te falta alguno, reserva igual. Lo resolvemos en la consulta.': 'If you’re missing any, book anyway. We’ll sort it out in the consultation.',
  'Cómo lo hacemos': 'How we do it',
  'Preguntas sobre este servicio': 'Questions about this service',
  'Año Nuevo': 'New Year’s Day',
  'Día de Martin Luther King': 'Martin Luther King Jr. Day',
  'Día de los Presidentes': 'Presidents’ Day',
  'Día de la Independencia': 'Independence Day',
  'Día del Trabajo': 'Labor Day',
  'Día de Colón': 'Columbus Day',
  'Día de los Veteranos': 'Veterans Day',
  'Acción de Gracias': 'Thanksgiving',
  'Navidad': 'Christmas',
  'Memorial Day': 'Memorial Day',
  'Juneteenth': 'Juneteenth',
  'Cerrado': 'Closed',
  'Sin citas este día': 'No appointments this day',
  'Ya no disponible': 'No longer available',
  'Completo': 'Fully booked',
  'Reserva tu consulta gratuita': 'Book your free consultation',
  '30 minutos con Cristina por Google Meet. Cuéntanos tu caso y sal con los siguientes pasos claros.': '30 minutes with Cristina on Google Meet. Tell us your case and leave with clear next steps.',
  'Cita de prueba registrada': 'Test appointment saved',
  '{f}, hora de Florida. Esta es una versión de muestra: la reserva no se ha enviado.': '{f}, Florida time. This is a sample version: the booking has not been sent.',
  'Hacer otra reserva': 'Make another booking',
  'No hay horas disponibles. Escríbenos por WhatsApp.': 'No times available. Message us on WhatsApp.',
  '{a} y {b}': '{a} and {b}',
  'Día': 'Day',
  'Hora': 'Time',
  'Citas de lunes a viernes.': 'Appointments Monday to Friday.',
  'Citas de lunes a sábado.': 'Appointments Monday to Saturday.',
  'Citas de lunes a domingo.': 'Appointments Monday to Sunday.',
  'Citas de lunes a viernes y domingos.': 'Appointments Monday to Friday and Sunday.',
  'Días cerrados: {l}.': 'Closed: {l}.',
  'Hora de Florida (ET). Versión de muestra: las reservas todavía no se envían.': 'Florida time (ET). Sample version: bookings are not being sent yet.',
  'Nombre': 'Name',
  'Teléfono': 'Phone',
  'Correo': 'Email',
  'Mensaje': 'Message',
  'Reservar': 'Book',
  'Horario': 'Hours',
  'Lunes a viernes': 'Monday to Friday',
  'Sábados': 'Saturday',
  'Sábados cerrado': 'Closed Saturday',
  'Domingos': 'Sunday',
  'Domingos cerrado': 'Closed Sunday',
  '{a} a {b}': '{a} to {b}',
  'Escríbenos': 'Write to us',
  'Versión de muestra en revisión.': 'Sample version under review.',
  'Misión': 'Mission',
  'Facilitar el crecimiento y cumplimiento contable de empresas y particulares, con atención personalizada y resultados eficientes.': 'To support the growth and accounting compliance of companies and individuals, with personal attention and efficient results.',
  'Visión': 'Vision',
  'Convertirnos en el aliado preferido de empresarios y emprendedores en EE. UU., por nuestra excelencia y compromiso con su éxito.': 'To become the preferred ally of business owners and entrepreneurs in the U.S., for our excellence and commitment to their success.',
  'Soluciones completas': 'Complete solutions',
  'Desde la apertura de tu empresa hasta la contabilidad y la gestión de tu nómina.': 'From opening your company to accounting and payroll.',
  'Atención personalizada': 'Personal attention',
  'Cada cliente recibe un servicio hecho a medida según sus necesidades.': 'Each client gets a service tailored to their needs.',
  'Experiencia y compromiso': 'Experience and commitment',
  'Trabajamos con empresarios, emprendedores y familias en EE. UU.': 'We work with business owners, entrepreneurs and families in the U.S.',
  'Confidencialidad y ética': 'Confidentiality and ethics',
  'Manejo seguro y profesional de toda tu información.': 'Safe, professional handling of all your information.',
  'Servicios contables integrales para empresarios, emprendedores y particulares en Estados Unidos.': 'Full accounting services for business owners, entrepreneurs and individuals in the United States.',
  'Simplificamos tus procesos contables': 'We simplify your accounting',
  'Te ayudamos a alcanzar tus metas con eficiencia, precisión y tranquilidad.': 'We help you reach your goals with efficiency, accuracy and peace of mind.',
  'Hablar con Cristina': 'Talk to Cristina',
  'Cómo trabajamos contigo': 'How we work with you',
  'Guías para declarar, abrir y mantener tu empresa.': 'Guides to filing taxes and to opening and maintaining your company.',
  'Contáctanos': 'Contact us',
  'Nos encanta saber de ti. Escríbenos o reserva una hora.': 'We love hearing from you. Write to us or book a time.',
  'Déjanos tu mensaje': 'Leave us a message',
  'No incluyas tu número de Seguro Social ni documentos fiscales en este formulario.': 'Don’t include your Social Security number or tax documents in this form.',
  'Versión de muestra: los mensajes todavía no se envían.': 'Sample version: messages are not being sent yet.',
  'Enviar mensaje': 'Send message',
  'lista-de-documentos.pdf': 'document-checklist.pdf',
  'Descargando la lista en PDF.': 'Downloading the PDF list.',
  'Correo apuntado. Es una versión de muestra: no se enviará nada.': 'Email saved. This is a sample version: nothing will be sent.',
  'Escribe tu nombre.': 'Enter your name.',
  'Escribe un teléfono con código de área, por ejemplo 954 555 0100.': 'Enter a phone number with area code, for example 954 555 0100.',
  'Escribe tu mensaje.': 'Write your message.',
  'Elige una hora para tu cita.': 'Choose a time for your appointment.',
  'No se pudo guardar en este navegador. Escríbenos por WhatsApp.': 'We could not save this in your browser. Please message us on WhatsApp.',
  'Esa hora ya no está disponible. Elige otra.': 'That time is no longer available. Please choose another.',
  'Esa hora se acaba de ocupar. Elige otra.': 'That time was just taken. Please choose another.',
  'Versión de muestra: el mensaje no se ha enviado.': 'Sample version: the message has not been sent.'
};
// Los textos de TEXTOS que juntan varias frases no están en UI_EN tal cual.
const EN_TEXTOS = {
  nosotros: {
    mision: ['Misión', 'Facilitar el crecimiento y cumplimiento contable de empresas y particulares, con atención personalizada y resultados eficientes.', 'Visión', 'Convertirnos en el aliado preferido de empresarios y emprendedores en EE. UU., por nuestra excelencia y compromiso con su éxito.'],
    valores: ['Soluciones completas', 'Desde la apertura de tu empresa hasta la contabilidad y la gestión de tu nómina.', 'Atención personalizada', 'Cada cliente recibe un servicio hecho a medida según sus necesidades.', 'Experiencia y compromiso', 'Trabajamos con empresarios, emprendedores y familias en EE. UU.', 'Confidencialidad y ética', 'Manejo seguro y profesional de toda tu información.']
  }
};
const inglesInicial = (s, k, v) => { const l = EN_TEXTOS[s]?.[k]; return l ? l.map((x, i) => UI_EN[x] + (i % 2 ? '\n' : ': ')).join('').trim() : UI_EN[v] ?? v; };
// Cada elemento lleva su inglés dentro (en: {...}); así se mueve, se publica y se restaura con él.
function conIngles(c) {
  // Contenido guardado antes de que existieran estos campos: se completa con los textos iniciales.
  c.contacto.whatsapp ??= c.contacto.florida;
  if (!c.dias) { // antes el horario estaba en Contacto y los días cerrados, en una lista de texto
    const k = c.contacto, d = c.dias = JSON.parse(JSON.stringify(INICIAL.dias)); for (const x of ['abre', 'cierra', 'sabAbre', 'sabCierra']) if (k[x]) d[x] = k[x];
    if (+d.sabCierra <= +d.sabAbre) Object.assign(d, { sabado: false, sabAbre: INICIAL.dias.sabAbre, sabCierra: INICIAL.dias.sabCierra });
    for (const l of (k.cerrados || '').split('\n')) { const m = l.match(/^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*(.*)$/); if (m) d.fechas[`${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`] = { abierto: false, nota: m[4].trim() }; }
    for (const x of ['abre', 'cierra', 'sabAbre', 'sabCierra', 'cerrados']) delete k[x];
  }
  for (const x in RECORTE) { const [s, k] = x.split('.'); c[s] ??= {}; for (const o of Array.isArray(c[s]) ? c[s] : [c[s]]) { if (INICIAL[s][k]) o[k] ??= INICIAL[s][k]; encuadrar(o, k); } }
  for (const s of ['portada', 'contacto', ...Object.keys(TEXTOS)]) { c[s] ??= {}; for (const k in INICIAL[s]) if (k !== 'en') c[s][k] ??= INICIAL[s][k]; }
  for (const s in TEXTOS) { c[s].en ??= {}; for (const [k, , t, v] of camposDe(s)) if (!esFoto(t)) c[s].en[k] ??= inglesInicial(s, k, v); }
  for (const s in CONTENIDO_EN) {
    if (Array.isArray(c[s])) for (const x of c[s]) x.en ??= { ...CONTENIDO_EN[s][x.id] };
    else { c[s].en ??= {}; for (const k in CONTENIDO_EN[s]) c[s].en[k] ??= CONTENIDO_EN[s][k]; }
  }
  return c;
}
conIngles(INICIAL);
