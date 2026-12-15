import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Erro inesperado na aplicação:', error, info.componentStack)
  }

  private handleReload = () => {
    window.location.reload()
  }

  private handleHome = () => {
    window.location.assign('/')
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main className="not-found-page" role="alert">
        <div className="container not-found-page__inner">
          <span className="not-found-page__code">ERRO <i /> ANGOBOT DIGITAL AO</span>
          <h1>Algo não correu<br /><span>como esperado.</span></h1>
          <p>Ocorreu um erro inesperado ao carregar esta página. Pode tentar novamente ou voltar ao início.</p>
          <div>
            <button className="button button--primary" type="button" onClick={this.handleReload}>
              <RefreshCw size={16} /> Tentar novamente
            </button>
            <button className="button button--dark-outline" type="button" onClick={this.handleHome}>
              <ArrowLeft size={16} /> Voltar ao início
            </button>
          </div>
        </div>
      </main>
    )
  }
}
