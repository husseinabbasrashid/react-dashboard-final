import { InputHTMLAttributes } from 'react'

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id?: string
  label: string
  error?: string
  className?: string
}

const InputField = ({ id, label, error, className = '', ...inputProps }: InputFieldProps) => {
  const inputId = id || (inputProps.name as string)

  return (
    <div className={`field ${className}`}>
      <label htmlFor={inputId} className="field__label">
        {label}
      </label>
      <input
        id={inputId}
        className={`field__input ${error ? 'field__input--error' : ''}`}
        aria-describedby={error ? `${inputId}-error` : undefined}
        aria-invalid={Boolean(error)}
        {...inputProps}
      />
      {error && (
        <span id={`${inputId}-error`} className="field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export default InputField
