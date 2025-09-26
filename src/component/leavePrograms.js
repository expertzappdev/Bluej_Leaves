// src/data/leavePrograms.js

export const leavePrograms = {
  California: {
    small: [
      {
        title: "Paid Family Leave (PFL)",
        duration: "Up to 8 weeks",
        description:
          "Provides 70‑90% of pay while bonding with a new child, caring for a family member with a serious health condition, or U.S. military family leave.",
        type: "Paid",
      },
      {
        title: "State Disability Insurance (SDI)",
        duration: "Up to 52 weeks",
        description:
          "Provides 70‑90% of pay when you're unable to work due to your own non‑work‑related illness, injury, or pregnancy.",
        type: "Paid",
      },
    ],
    large: [
      {
        title: "Paid Family Leave (PFL)",
        duration: "Up to 4 months",
        description:
          "Provides 70‑90% of pay while bonding with a new child, caring for a family member with a serious health condition, or U.S. military family leave.",
        type: "Paid",
      },
      {
        title: "Pregnancy Disability Leave (PDL)",
        duration: "Up to 4 months",
        description:
          "Job-protected leave for pregnancy, childbirth, or related medical conditions.",
        type: "Unpaid",
      },
      {
        title: "California Family Rights Act (CFRA)",
        duration: "Up to 12 weeks",
        description:
          "Job-protected leave for bonding with a new child, caring for a family member.",
        type: "Unpaid",
      },
      {
        title: "Paid Sick Leave (PSL)",
        duration: "At least 5 days or 40 hours per year",
        description:
          "Provides paid time off for illness, medical appointments, or caring for a family member.",
        type: "Paid",
      },
    ],
  },

  NewYork: {
    any: [
      {
        title: "Paid Family Leave (PFL)",
        duration: "Up to 12 weeks",
        description:
          "Provides 67% of pay while bonding with a new child, caring for a family member with a serious health condition, or U.S. military family leave.",
        type: "Paid",
      },
      {
        title: "State Disability Insurance (DBL)",
        duration: "Up to 26 weeks",
        description:
          "Provides 50% of pay while unable to work due to one's own non‑work‑related illness, injury, or pregnancy.",
        type: "Paid",
      },
      {
        title: "Paid Sick Leave (PSL)",
        duration: "At least 40 hours",
        description:
          "As a smaller employer, you only have to provide unpaid leave unless your business has net income of over $1 million.",
        type: "Unpaid",
      },
    ],
  },
 NewJersey: {
    small: [
      {
        title: "Family Leave Insurance (FLI)",
        // duration: "Up to 12 weeks",
        description:
          "For bonding and caregiving time.",
        type: "Paid",
      },
      {
        title: "Temporary Disability Insurance (TDI)",
        // duration: "Up to 40 hours per year",
        description:
          "For an employee's own qualifying health condition.",
        type: "Paid",
      },
      {
        title: "Paid Sick Leave (PSL)",
        duration: "Up to 40 hours/year",
        description:
          "Covers personal need or family care.",
        type: "Paid",
      },
    ],
    large: [
      {
        title: "Family Leave Insurance (FLI)",
        // duration: "Up to 12 weeks",
        description:
          "For bonding and caregiving time.",
        type: "Paid",
      },
      {
        title: "Temporary Disability Insurance (TDI)",
        // duration: "Up to 40 hours per year",
        description:
          "For an employee's own qualifying health condition",
        type: "Paid",
      },
       {
        title: "Paid Sick Leave (PSL)",
        duration: "Up to 40 hours/year",
        // description:
        //   "For an employee's own qualifying health condition",
        type: "Paid",
      },
      {
        title: "New Jersey Family Leave Act (NJFLA)",
        // duration: "Up to 12 weeks",
        description:
          "Unpaid job-protected time off Unpaid",
        type: "Unpaid",
      },
    ],
  },
  Massachusetts: {
    small: [
      {
        title: "Paid Family and Medical Leave (PFML)",
        // duration: "Up to 26 weeks per benefit year",
        description:
          "Up to 26 weeks total.Covers bonding, medical, ano caregiving. Funded through employee payroll contributions.",
        // type: "Paid",
      },
       {
        title: "Earned Sick Time",
        // duration: "Up to 26 weeks per benefit year",
        description:
          "Up to 40 hours a year. For very small teams like yours, this time may be unpaid.",
        // type: "Paid",
      },
      {
        title: "Contributions",
        // duration: "Up to 26 weeks per benefit year",
        description: "At this size, you only need to withhold employee contributions. No employer contributions required.",
        // type: "Paid",
      },
    ],
    medium: [
      {
        title: "Paid Family and Medical Leave (PFML)",
        // duration: "Up to 26 weeks per benefit year",
        description:
          "Up to 26 weeks of job-protected leave with partial wage replacement. Covers bonding, medical leave, caregiving, and certain military needs.",
        // type: "Paid",
      },
      {
        title: "Earned Sick Time",
        // duration: "Up to 26 weeks per benefit year",
        description:
          "Up to 40 hours each year. At your size, this time must be paid.",
        // type: "Paid",
      },
       {
        title: "Contributions",
        // duration: "Up to 26 weeks per benefit year",
        description:
          "You must withhold only employee contributions. Employer contributions are not required at this size.",
        // type: "Paid",
      },
    ],
    large: [
      {
        title: "Paid Family and Medical Leave (PFML)",
        // duration: "Up to 26 weeks per benefit year",
        description:
          "Up to 26 weeks within a year for medical care, family care, or to bond with a child",
        type: "Paid",
      },
      {
        title: "Earned Sick Time (EST)",
        // duration: "Up to 40 hours per year",
        description:
          "Up to 40 hours each year.At large employers like yours, this time must be paid",
        type: "Paid",
      },
      {
        title: "Contributions",
        // duration: "Up to 40 hours per year",
        description:
          "For Paid Family and Medical Leave, you must withhold both employer and employee contributions.",
        // type: "Paid",
      },
    ],
  },
Connecticut: {
  any: [
    {
      title: "Connecticut Paid Leave (CTPL)",
      // duration: "Up to 12 weeks per 12-month period",
      description:
        "Provides paid leave for medical, caregiving, bonding, safe, and military family reasons.",
      // type: "Paid",
    },
    {
      // title: "Connecticut Paid Leave (CTPL)",
      // duration: "Up to 12 weeks per 12-month period",
      description:
        "CTPL is funded entirely by employee payroll contributions (0.5% of wages), no employer share is required.",
      // type: "Paid",
      },
      {
      // title: "Connecticut Paid Leave (CTPL)",
      // duration: "Up to 12 weeks per 12-month period",
      description:
        "Workers must meet earnings and coverage eligibility rules under CTPL to qualify for income-replacement benefits.",
      // type: "Paid",
      },
    {
      title: "Connecticut Family and Medical Leave Act (CT FMLA)",
      // duration: "Up to 12 weeks in a 12-month period",
      description:
        "Provides job protection and continued health insurance during leave; after 3 months emply-ment, employees are eligible under.",
      // type: "Unpaid (job-protected)",
    },
  ],
},
Washington: {
  small: [
    {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Washington provides Paid Family & Medical Leave (PFML) for bonding, medical leave, caregiving, or military family needs.",
      // type: "Paid",
    },
    {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Benefits are funded through employee payroll contributions.",
      // type: "Paid",
    },
     {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "You are responsible for withholding and submitting employee contributions to the state",
      // type: "Paid",
    },
     {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Employees become eligible after working 820 hours in Washington during the qualifying period.",
      // type: "Paid",
    },
    {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Paid leave is administered and paid out by the Washington Employment Security Department (ESD).",
      // type: "Paid",
    },
  ],
  large: [
    {
      title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Provides paid time off for medical, family, bonding, or military-related leave.",
      // type: "Paid",
    },
    {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Funded through a combination of employee and employer contributions.",
      // type: "Paid",
    },
     {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Employees become eligible after working 820 hours in Washington during the qualifying period.",
      // type: "Paid",
    },
    {
      // title: "Washington Paid Family and Medical Leave (PFML)",
      // duration: "Up to 12 weeks (up to 18 weeks for certain conditions)",
      description:
        "Administered by the Washington Employment Security Department.",
      // type: "Paid",
    },
  ],
},
Colorado: {
  small: [
    {
      title: "Colorado Paid Family and Medical Leave Insurance (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Provides up to 12 weeks of paid time off for medical, family, bonding, or military-related leave.",
      // type: "Paid",
    },
    {
      // title: "Colorado Paid Family and Medical Leave Insurance (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "An additional 4 weeks may be available for pregnancy or childbirth complications.",
      // type: "Paid",
    },
    {
      // title: "Colorado Paid Family and Medical Leave Insurance (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Funded primarily by employee contributions.",
      // type: "Paid",
    },
    {
      // title: "Colorado Paid Family and Medical Leave Insurance (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Employers with fewer than 10 employees are not required to contribute.",
      // type: "Paid",
    },
    {
      // title: "Colorado Paid Family and Medical Leave Insurance (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Employees become eligible after earning $2,500 in Colorado over the base period.",
      // type: "Paid",
    },
  ],
  large: [
    {
      title: "Colorado Paid Family & Medical Leave (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Provides paid time off for medical, family, bonding, or military-related leave.",
      // type: "Paid",
    },
    {
      // title: "Colorado Paid Family & Medical Leave (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Funded through a combination of employee and employer contributions.",
      // type: "Paid",
    },
    {
      // title: "Colorado Paid Family & Medical Leave (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Employees with 10+ employees must contribute the employer share.",
      // type: "Paid",
    },
     {
      // title: "Colorado Paid Family & Medical Leave (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Up to 12 weeks of leave, with an additional 4 weeks available for pregnancy or childbirth complications.",
      // type: "Paid",
    },
    {
      // title: "Colorado Paid Family & Medical Leave (FAMLI)",
      // duration: "Up to 12 weeks (up to 16 weeks for complications during pregnancy or childbirth)",
      description:
        "Administered by the Colorado Department of Labor & Employment.",
      // type: "Paid",
    },
  ],
},
Oregon: {
  small: [
    {
      title: "Paid Leave Oregon",
      duration: "Up to 12 weeks (plus 2 additional weeks for pregnancy-related leave)",
      description:
        "Provides paid time off for family, medical, or safe leave. All employees are covered, regardless of employer size, though small employers (fewer than 25 employees) are not required to pay the employer portion of contributions.",
      type: "Paid",
    },
  ],
},

  // ... add more states similarly ...

  Default: {
    any: [
      {
        title: "No compliance data available",
        duration: "",
        description: "",
        type: "",
      },
    ],
  },
};
