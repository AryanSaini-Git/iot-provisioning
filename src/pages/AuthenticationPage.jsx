import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import { builtInCredentials } from '../data/builtInCredentials.js'
import { authenticateLocalAccount, registerLocalAccount } from '../utils/localAuthentication.js'

export default function AuthenticationPage({ onAuthenticate }) {
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [keepSignedIn, setKeepSignedIn] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const isRegistering = mode === 'register'

  function changeMode(nextMode) {
    setMode(nextMode)
    setPassword('')
    setConfirmPassword('')
    setError('')
    setMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (isRegistering && password.length < 8) {
      setError('Use a password with at least 8 characters.')
      return
    }

    if (isRegistering && password !== confirmPassword) {
      setError('The passwords do not match.')
      return
    }

    setSubmitting(true)
    if (isRegistering) {
      try {
        await registerLocalAccount(email, password)
        setMode('signin')
        setPassword('')
        setConfirmPassword('')
        setMessage('Account saved in this browser. Sign in with your new credentials.')
      } catch (registrationError) {
        setError(registrationError.message || 'Could not save this account.')
      } finally {
        setSubmitting(false)
      }
      return
    }

    let authenticated = false
    try {
      authenticated = await authenticateLocalAccount(email, password)
      if (!authenticated) setError('Email or password is incorrect.')
    } catch (authenticationError) {
      setError(authenticationError.message || 'Could not verify this account.')
    }
    setSubmitting(false)
    if (authenticated) {
      try {
        onAuthenticate(email.trim().toLowerCase(), keepSignedIn)
      } catch (sessionError) {
        setError(sessionError.message || 'Could not save your sign-in session.')
      }
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-visual">
        <a className="brand auth-brand" href="#" onClick={(event) => event.preventDefault()}>
          <span className="brand-mark"><Icon name="layers" size={21} /></span>
          <span className="brand-name">IOT-Provisioning Devices</span>
        </a>
        <div className="auth-visual-copy">
          <div className="auth-kicker"><span /> TRUSTED DEVICE OPERATIONS</div>
          <h1>Provision with<br />confidence.</h1>
          <p>Establish device identity, verify firmware, and bring trusted hardware online.</p>
        </div>
        <div className="auth-process">
          <div><span>01</span><strong>Register device identity</strong><small>Bind each device to a unique record.</small></div>
          <div><span>02</span><strong>Verify firmware</strong><small>Check integrity before activation.</small></div>
          <div><span>03</span><strong>Record the event</strong><small>Keep an auditable provisioning trail.</small></div>
        </div>
        <div className="auth-visual-footer"><span><i /> PRIVATE TEST NETWORK</span><span>NX-1042</span></div>
      </section>

      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand">
            <span className="brand-mark"><Icon name="layers" size={21} /></span>
            <span className="brand-name">IOT-Provisioning Devices</span>
          </div>
          <div className="auth-heading">
            <span className="auth-heading-icon"><Icon name="fingerprint" size={19} /></span>
            <div className="auth-kicker">{isRegistering ? 'CREATE A LOCAL ACCOUNT' : 'WELCOME TO IOT-PROVISIONING DEVICES'}</div>
            <h2>{isRegistering ? 'Register your account' : 'Sign in to your workspace'}</h2>
            <p>{isRegistering ? 'Create credentials saved only in this browser.' : 'Enter your details to continue to your workspace.'}</p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-label" htmlFor="auth-email">Work email</label>
            <div className="auth-input-wrap">
              <Icon name="devices" size={17} />
              <input id="auth-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" />
            </div>
            <div className="auth-password-label">
              <label className="auth-label" htmlFor="auth-password">Password</label>
            </div>
            <div className="auth-input-wrap">
              <Icon name="shield" size={17} />
              <input id="auth-password" type={showPassword ? 'text' : 'password'} autoComplete={isRegistering ? 'new-password' : 'current-password'} minLength={isRegistering ? 8 : undefined} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder={isRegistering ? 'At least 8 characters' : 'Enter your password'} />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button>
            </div>
            {!isRegistering && <label className="keep-signed-in"><input type="checkbox" checked={keepSignedIn} onChange={(event) => setKeepSignedIn(event.target.checked)} /><span>Keep me signed in</span></label>}
            {isRegistering && (
              <>
                <label className="auth-label auth-confirm-label" htmlFor="auth-confirm-password">Confirm password</label>
                <div className="auth-input-wrap">
                  <Icon name="shield" size={17} />
                  <input id="auth-confirm-password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Re-enter your password" />
                </div>
              </>
            )}
            {error && <p className="auth-error" role="alert">{error}</p>}
            {message && <p className="auth-success" role="status">{message}</p>}
            <button type="submit" className="primary-button auth-submit" disabled={submitting}>{submitting ? 'Please wait…' : isRegistering ? 'Create account' : 'Continue'} <Icon name="arrow" size={15} /></button>
          </form>

          {!isRegistering && (
            <div className="auth-credentials">
              <div className="auth-credentials-heading"><strong>Workspace account</strong><span>Local access</span></div>
              <div className="auth-credential-row"><span>Email</span><code>{builtInCredentials.email}</code></div>
              <div className="auth-credential-row"><span>Password</span><code>{builtInCredentials.password}</code></div>
              <button type="button" className="auth-fill-button" onClick={() => { setEmail(builtInCredentials.email); setPassword(builtInCredentials.password); setError(''); setMessage('') }}>Use saved credentials</button>
            </div>
          )}

          <div className="auth-mode-switch">
            {isRegistering ? 'Already registered?' : 'New to the workspace?'}
            <button type="button" onClick={() => changeMode(isRegistering ? 'signin' : 'register')}>{isRegistering ? 'Sign in' : 'Create account'}</button>
          </div>
          <div className="auth-security-note"><Icon name="info" size={16} /><p><strong>Local development access.</strong> Accounts are saved in this browser with a salted password verifier. This is not production authentication; connect a trusted identity provider before deployment.</p></div>
          <div className="auth-support">Need help? Contact your workspace administrator.</div>
        </div>
        <div className="auth-legal"><span>© 2025 IOT-Provisioning Devices</span><span>Secure device provisioning workspace</span></div>
      </section>
    </main>
  )
}
