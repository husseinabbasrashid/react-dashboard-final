import { Component, ReactNode, ErrorInfo } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback

      return (
        <div className="error-boundary" role="alert">
          <span className="error-boundary__icon" aria-hidden="true">⚠</span>
          <h2 className="error-boundary__title">حدث خطأ غير متوقع</h2>
          <p className="error-boundary__msg">{this.state.error?.message}</p>
          <button className="btn btn--outline" onClick={this.handleReset}>
            إعادة المحاولة
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
