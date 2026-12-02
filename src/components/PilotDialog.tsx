import { useEffect, useRef, useState } from 'react'
import { savePilotRequest, validatePilotFields } from '../utils/pilotStorage'

interface PilotDialogProps {
  isOpen: boolean
  onClose: () => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

export function PilotDialog({ isOpen, onClose, triggerRef }: PilotDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const firstInputRef = useRef<HTMLInputElement>(null)
  const isSubmittingRef = useRef(false)

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [statusMessage, setStatusMessage] = useState('')
  const [storageError, setStorageError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    setErrors({})
    setStatusMessage('')
    setStorageError('')
    isSubmittingRef.current = false
    setIsSubmitting(false)

    const frame = requestAnimationFrame(() => {
      firstInputRef.current?.focus()
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      triggerRef.current?.focus()
    }
  }, [isOpen, onClose, triggerRef])

  if (!isOpen) {
    return null
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmittingRef.current) {
      return
    }

    const form = event.currentTarget
    setStatusMessage('')
    setStorageError('')

    const fieldErrors = validatePilotFields(form)
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      const firstInvalidName = Object.keys(fieldErrors)[0]
      const firstInvalidInput = form.elements.namedItem(firstInvalidName) as HTMLElement | null
      firstInvalidInput?.focus()
      return
    }

    setErrors({})
    isSubmittingRef.current = true
    setIsSubmitting(true)

    try {
      savePilotRequest(form)
      form.reset()
      setStatusMessage('Pilot request submitted.')
    } catch {
      setStorageError(
        'Your request could not be submitted. Please check your browser settings and try again.'
      )
    } finally {
      isSubmittingRef.current = false
      setIsSubmitting(false)
    }
  }

  return (
    <div
      className="dialog-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        ref={dialogRef}
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pilot-dialog-title"
        aria-describedby="pilot-dialog-desc"
      >
        <div className="dialog-header">
          <div>
            <p className="eyebrow">West London Pilot &amp; Look-Ahead</p>
            <h2 id="pilot-dialog-title">Request a Pilot</h2>
          </div>
          <button
            type="button"
            className="dialog-close"
            aria-label="Close Request a Pilot dialog"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <p id="pilot-dialog-desc" className="dialog-intro">
          Enter your pharmacy or organisation details below. Do not enter patient or prescription
          information.
        </p>

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="pilot-form">
          <div className="form-field">
            <label htmlFor="pilot-fullName">Full Name</label>
            <input
              ref={firstInputRef}
              id="pilot-fullName"
              name="fullName"
              type="text"
              required
              autoComplete="off"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            />
            {errors.fullName && (
              <p id="error-fullName" className="field-error" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="pilot-phoneNumber">Phone Number</label>
            <input
              id="pilot-phoneNumber"
              name="phoneNumber"
              type="tel"
              required
              autoComplete="off"
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={errors.phoneNumber ? 'error-phoneNumber' : undefined}
            />
            {errors.phoneNumber && (
              <p id="error-phoneNumber" className="field-error" role="alert">
                {errors.phoneNumber}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="pilot-emailAddress">Email Address</label>
            <input
              id="pilot-emailAddress"
              name="emailAddress"
              type="email"
              required
              autoComplete="off"
              aria-invalid={Boolean(errors.emailAddress)}
              aria-describedby={errors.emailAddress ? 'error-emailAddress' : undefined}
            />
            {errors.emailAddress && (
              <p id="error-emailAddress" className="field-error" role="alert">
                {errors.emailAddress}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="pilot-organisationName">Organisation Name</label>
            <input
              id="pilot-organisationName"
              name="organisationName"
              type="text"
              required
              autoComplete="off"
              aria-invalid={Boolean(errors.organisationName)}
              aria-describedby={errors.organisationName ? 'error-organisationName' : undefined}
            />
            {errors.organisationName && (
              <p id="error-organisationName" className="field-error" role="alert">
                {errors.organisationName}
              </p>
            )}
          </div>

          {statusMessage && (
            <p className="form-status-success" role="status" aria-live="polite">
              {statusMessage}
            </p>
          )}

          {storageError && (
            <p className="form-status-error" role="alert">
              {storageError}
            </p>
          )}

          <div className="dialog-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              Send a Pilot Request
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
