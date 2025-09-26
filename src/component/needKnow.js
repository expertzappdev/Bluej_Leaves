// src/leaveKnow.js

export const leaveKnow = {
  California: {
    small: [
      {
        title: "What you need to know in California",
        description: [
          {
            detail: "Even the smallest teams must comply with Paid Sick Leave.",
            checkbox: true
          },
          {
            detail: "Employees earn at least 1 hour of PSL for every 30 hours worked.",
            checkbox: true
          },
          {
            note: [
              {
                heading: "Tip:",
                detail: "PFL and SDI have a one-week waiting period.",
              },
              {
                heading: "FYI:",
                detail: "Both programs are funded through payroll deductions.",
              },
            ]
          }

        ],
      },
    ],
    large: [
      {
        title: "What you need to know in California",
        description: [
          {
            detail: "Two key programs, CFRA and PFL, often overlap.Know how they coordinate.",
            checkbox: true
          },
          {
            detail: "CFRA applies to employers with 5+ employees, broader than the federal 50+ threshold.",
            checkbox: true
          },
          {
            detail: "Job protection versus pay. CFRA = job protection, PFL and SDI = income replacement. Employees may qualify for both.",
            checkbox: true
          },
          {
            detail: "Employers can apply to offer their own plan, but it must meet or exceed state benefits.",
            checkbox: true
          },
        ],
      },
    ],
  },
  NewYork: {
    any: [
      {
        title: "What you need to know in New York",
        description: [
          {
            detail: "DBL and PFL are separate laws but often bundled by the same carrier.",
            checkbox:true
          },
          {
            detail: "Claims cap overlap - watch for double-dipping.",
            checkbox:true
          },
          {
            detail: "Private plans are allowed but must be filed and approved by the state.",
            checkbox:true
          },
          {
            detail: "Job protections apply under PFL but not DBL.",
            checkbox:true
          },
          {
            detail: "Employee notices must be posted and provided.",
            checkbox:true
          },
          {
            heading: "Contributions are shared by employer and employees, check annual rates.",
          },
        ],
      },
    ],
  },
  Massachusetts: {
    small: [
      {
        title: "What you need to know",
        description: [
          {
            detail: "You don't need to contribute the employer share for PFML",
          },
          {
            detail: "Withhold and submit employee contributions.",
            checkbox:true
          },
          {
            detail: "Provide job protection and maintain health coverage during PFML.",
            checkbox:true
          },
          {
            detail: "Sick time must be offered but can be unpaid.",
            checkbox:true
          },
          {
            detail: "You still need to post notices and track leave use.",
            checkbox:true
          },
        ],
      },
    ],
    medium: [
      {
        title: "What You Need to Know",
        description: [
          {
            detail: "You are not required to contribute the employer share for PFML.",
            checkbox:true
          },
          {
            detail: "You must provide paid sick time.",
            checkbox:true
          },
          {
            detail: "Employees can earn up to 40 hours of paid sick time per year.",
            checkbox:true
          },
          {
            detail: "Tracking sick time accrual is a common compliance gap - make sure your system is accurate.",
            checkbox:true
          },
          {
            detail: "Private PFML plans must be state-approved.",
            checkbox:true
          },
        ],
      },
    ],
    large: [
      {
        title: "What You Need to Know",
        description: [
          {
            detail: "You must contribute the employer share of PFML",
          },
          {
            detail: "You must provide paid sick leave under state law.",
             checkbox:true
          },
          {
            detail: "Employees can earn up to 40 hours of paid sick time per year.",
             checkbox:true
          },
          {
            detail: "Coordinating leave (PFML, sick time, PTO, STD) can help prevent overpayment or benefit stacking",
             checkbox:true
          },
          {
            detail: "If using a private PFML plan, it must be state-approved and meet all program requirements.",
             checkbox:true
          },
          {
            detail: "Private plans must be renewed annually and may require extra documentation.",
             checkbox:true
          },
        ],
      },
    ],
  },
  Connecticut: {
    any: [
      {
        title: "Here's what you need to know in Connecticut",
        description: [
          {
            detail: "Paid Leave benefits are funded by employees only. Employers do not contribute but are responsible for withholding and submitting payments.",
             checkbox:true
          },
          {
            detail: "Employees are eligible for Paid Leave after three months of employment.",
             checkbox:true
          },
          {
            detail: "You're required to apply for a private plan exemption if you don't want to use the state plan.",
             checkbox:true
          },
          {
            detail: "Track leave usage and ensure employees receive job protection and continued health insurance.",
             checkbox:true
          },
        ],
      },
    ],
  },
  Washington: {
    small: [
      {
        title: "What You Need to Know in Washington",
        description: [
          {
            heading: "Size matters",
            detail: "Washington looks at your quarterly reports to determine your average employee count. If you had fewer than 50 employees last year, that's what counts this year.",
          },
          {
            heading: "You're not required to pay the employer share",
            detail: "Employers with fewer than 50 employees don't have to contribute the employer portion of Paid Family & Medical Leave (PFML) premiums - but you can choose to.",
          },
          {
            heading: "Grants are available - if you opt in",
            detail: "If you choose to pay the employer share, you may be eligible for small business grants from the state to help cover costs when employees take leave.",
          },
        ],
      },
    ],
    large: [
      {
        title: "What Washington Employers Need to Know",
        description: [
          {
            heading: "Size matters",
            detail: "Washington uses your quarterly reports to determine your headcount. Once you cross the 50-employee threshold, you're responsible for both your share and the employee's share of PFML premiums.",
          },
          {
            heading: "Withholding required",
            detail: "You must withhold the employee portion and contribute the employer share of PFML premiums.",
          },
          {
            heading: "Private plan option",
            detail: "You may apply to run a state-approved voluntary plan that meets or exceeds PFML.",
          },
        ],
      },
    ],
  },
  Colorado: {
    small: [
      {
        title: "What you need to know in Colorado",
        description: [
          {
            heading: "Size matters",
            detail: "Employers with fewer than 10 employees are not responsible for the employer share of PFML premiums.",
          },
          {
            heading: "Eligibility",
            detail: "Employees qualify after earning $2,500 in the state during the base period.",
          },
          {
            heading: "Private plan flexibility",
            detail: "You can apply for a private plan that meets or exceeds state requirements.",
          },
          {
            heading: "Size assessed by state",
            detail: "Colorado uses your wage data to determine your employee count.",
          },
        ],
      },
    ],
    large: [
      {
        title: "What You Need to Know in Colorado",
        description: [
          {
            heading: "Size matters",
            detail: "Your headcount is determined by the state based on your quarterly payroll reports.",
          },
          {
            heading: "Eligibility",
            detail: "Employees are eligible once they've earned $2,500 in Colorado during the base period.",
          },
          {
            heading: "Private plan flexibility",
            detail: "You may offer a state-approved private plan with equal or greater benefits, subject to approval.",
          },
          {
            heading: "Size assessed by state",
            detail: "Employers with 10 or more employees must pay the employer share of PFMLI premiums.",
          },
        ],
      },
    ],
  },
  Oregon: {
    small: [
      {
        title: "What to keep in mind for Oregon",
        description: [
          {
            heading: "Eligibility:",
            detail: "💲Employees qualify once they earn at least $1000 in Oregon wages during the base year.",
          },
          {
            heading: "Private Plan:",
            detail: "📋Employer's using a private plan must offer benefits equal to or better than the state plan.",
          },
          {
            heading: "Coverage:",
            detail: "🧑🏻🤝🧑🏽Cover all eligible employees. Small employers (fewer than 25 employees), you only withhold the employee portion (60%)",
          },
          {
            heading: "Approval:",
            detail: "Go through State approval and annual renewal.",
          },
          {
            heading: "OFLA:",
            detail: "PLO is separate from 🛑OFLA (Oregon Family Leave Act) which applies to some employers based on size and tenure rules. Since you have less that 25 employees OFLA isn't required at this time.",
          },
        ],
      },
    ],
    large: [
      {
        title: "What to keep in mind for Oregon",
        description: [
          {
            heading: "PLO Eligibility:",
            detail: "Employees qualify once they earn at least $1000 in Oregon wages during the base year.",
          },
          {
            heading: "Coverage:",
            detail: "As a larger size employer (25+) you are responsible for (40%) of the contributions and your employees are responsible for their share of (60%).",
          },
          {
            heading: "OFLA:",
            detail: "Determine if the employee qualifies for OFLA (180 of employment + working 25 hrs. per week on average). PLO is separate from OFLA which applies to some employers, based on size and tenure rules. Since you have more than 25 employees OFLA is required.",
          },
          {
            heading: "Approval:",
            detail: "Go through Oregon for private plan approval and annual renewal of your private plan.",
          },
        ],
      },
    ],
  },
  Illinois: {
    any: [
      {
        title: "What to keep in mind for Illinois",
        description: [
          {
            heading: "This is separate from sick leave local ordinances like Chicago or Cook county earned sick time.",
          },
          {
            heading: "A policy must be in writing and shared with employees.",
          },
          {
            heading: "Retaliation for using leave is prohibited, and is enforced through the Illinois Dept. of labor.",
          },
        ],
      },
    ],
  },
  "Washington,D.C.": {
    any: [
      {
        title: "What to keep in mind for D.C.",
        description: [
          {
            heading: "Coverage is based on where the work is performed, not where the employer is located.",
          },
          {
            heading: "Remote workers must be counted if they physically work in D.C.",
          },
          {
            heading: "Employees must apply directly to the D.C. Office of Paid Family Leave.",
          },
          {
            heading: "No employer opt-out or private plan option, participation is mandatory.",
          },
        ],
      },
    ],
  },
  Default: {
    any: [
      {
        title: "Compliance Information",
        description: [{ heading: "No compliance data available yet" }],
      },
    ],
  },
};
