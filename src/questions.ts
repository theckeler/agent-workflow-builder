export interface Question {
  label: string
  text: string
  responseType: 'text' | 'yesno' | 'select'
  category: string
}

export const STATIC_QUESTIONS: Question[] = [
  {
    label: 'Verify Member ID',
    text: 'Can you please provide the member ID number for the patient?',
    responseType: 'text',
    category: 'Eligibility',
  },
  {
    label: 'Confirm Coverage Type',
    text: 'Is the patient covered under an HMO, PPO, or EPO plan?',
    responseType: 'select',
    category: 'Coverage',
  },
  {
    label: 'Check Deductible Status',
    text: 'What is the remaining deductible for this plan year?',
    responseType: 'text',
    category: 'Benefits',
  },
  {
    label: 'Verify Prior Auth',
    text: 'Is prior authorization required for this procedure code?',
    responseType: 'yesno',
    category: 'Authorization',
  },
  {
    label: 'Confirm Copay Amount',
    text: 'What is the copay or coinsurance amount for specialist visits?',
    responseType: 'text',
    category: 'Benefits',
  },
  {
    label: 'Check Out-of-Pocket Max',
    text: 'Has the patient met their out-of-pocket maximum for this plan year?',
    responseType: 'yesno',
    category: 'Benefits',
  },
  {
    label: 'Verify Network Status',
    text: 'Is the treating provider currently in-network for this plan?',
    responseType: 'yesno',
    category: 'Network',
  },
  {
    label: 'Confirm Effective Date',
    text: 'What is the effective date of the patient\'s current coverage?',
    responseType: 'text',
    category: 'Eligibility',
  },
]
