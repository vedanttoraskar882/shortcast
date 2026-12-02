export interface PilotRequestRecord {
  fullName: string
  phoneNumber: string
  emailAddress: string
  organisationName: string
  submittedAt: string
}

export function savePilotRequest(form: HTMLFormElement): PilotRequestRecord {
  const data = new FormData(form)
  const record: PilotRequestRecord = {
    fullName: String(data.get('fullName') ?? '').trim(),
    phoneNumber: String(data.get('phoneNumber') ?? '').trim(),
    emailAddress: String(data.get('emailAddress') ?? '').trim(),
    organisationName: String(data.get('organisationName') ?? '').trim(),
    submittedAt: new Date().toISOString(),
  }

  if (Object.values(record).some((value) => value.length === 0)) {
    throw new Error('Please complete all required fields.')
  }

  const key = `shortcast.pilotRequests.${crypto.randomUUID()}`
  localStorage.setItem(key, JSON.stringify(record))
  return record
}

export function validatePilotFields(form: HTMLFormElement): Record<string, string> {
  const errors: Record<string, string> = {}
  const data = new FormData(form)

  const fullName = String(data.get('fullName') ?? '').trim()
  const phoneNumber = String(data.get('phoneNumber') ?? '').trim()
  const emailAddress = String(data.get('emailAddress') ?? '').trim()
  const organisationName = String(data.get('organisationName') ?? '').trim()

  if (!fullName) {
    errors.fullName = 'Please enter your full name.'
  }

  if (!phoneNumber) {
    errors.phoneNumber = 'Please enter a telephone number.'
  } else if (!/^\+?[\d\s().-]{7,}$/.test(phoneNumber)) {
    errors.phoneNumber = 'Please enter a valid UK or international telephone number.'
  }

  const emailInput = form.elements.namedItem('emailAddress') as HTMLInputElement | null
  if (!emailAddress) {
    errors.emailAddress = 'Please enter your email address.'
  } else if (emailInput && !emailInput.validity.valid) {
    errors.emailAddress = 'Please enter a valid email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
    errors.emailAddress = 'Please enter a valid email address.'
  }

  if (!organisationName) {
    errors.organisationName = 'Please enter your pharmacy or organisation name.'
  }

  return errors
}
