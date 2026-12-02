import { builtInCredentials } from '../data/builtInCredentials.js'

const ACCOUNTS_STORAGE_KEY = 'iot-provisioning-devices-accounts-v1'
const SESSION_STORAGE_KEY = 'iot-provisioning-devices-session-v1'
const LEGACY_ACCOUNTS_STORAGE_KEY = 'nexora-demo-accounts-v1'
const LEGACY_SESSION_STORAGE_KEY = 'nexora-demo-session-v1'
const PASSWORD_ITERATIONS = 310000

export function readSignedInEmail() {
  try {
    const savedEmail = window.localStorage.getItem(SESSION_STORAGE_KEY)
    if (savedEmail) return savedEmail

    const legacyEmail = window.localStorage.getItem(LEGACY_SESSION_STORAGE_KEY)
    if (!legacyEmail) return ''

    const email = legacyEmail === 'demo@nexora.local' ? builtInCredentials.email : legacyEmail
    window.localStorage.setItem(SESSION_STORAGE_KEY, email)
    window.localStorage.removeItem(LEGACY_SESSION_STORAGE_KEY)
    return email
  } catch (error) {
    console.error('Could not restore the sign-in session.', error)
    return ''
  }
}

export function saveSignedInEmail(email) {
  window.localStorage.setItem(SESSION_STORAGE_KEY, email)
}

export function clearSignedInEmail() {
  window.localStorage.removeItem(SESSION_STORAGE_KEY)
  window.localStorage.removeItem(LEGACY_SESSION_STORAGE_KEY)
}

function encodeBase64(bytes) {
  return btoa(String.fromCharCode(...bytes))
}

function decodeBase64(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0))
}

function loadAccounts() {
  const saved = window.localStorage.getItem(ACCOUNTS_STORAGE_KEY) || window.localStorage.getItem(LEGACY_ACCOUNTS_STORAGE_KEY)
  if (!saved) return []

  let accounts
  try {
    accounts = JSON.parse(saved)
  } catch (error) {
    console.error('Could not parse locally registered accounts.', error)
    throw new Error('Saved accounts could not be read.', { cause: error })
  }

  if (!Array.isArray(accounts) || accounts.some((account) => (
    typeof account.email !== 'string' ||
    typeof account.salt !== 'string' ||
    typeof account.verifier !== 'string' ||
    !Number.isInteger(account.iterations)
  ))) {
    throw new Error('Saved local accounts have an invalid format.')
  }

  window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
  window.localStorage.removeItem(LEGACY_ACCOUNTS_STORAGE_KEY)
  return accounts
}

async function deriveVerifier(password, salt, iterations) {
  const key = await window.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  )
  const bits = await window.crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
    key,
    256,
  )
  return new Uint8Array(bits)
}

function matchesVerifier(actual, expected) {
  if (actual.length !== expected.length) return false
  let difference = 0
  for (let index = 0; index < actual.length; index += 1) {
    difference |= actual[index] ^ expected[index]
  }
  return difference === 0
}

export async function registerLocalAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase()
  if (normalizedEmail === builtInCredentials.email) {
    throw new Error('That email is reserved for the built-in workspace account.')
  }

  const accounts = loadAccounts()
  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw new Error('An account with this email is already registered in this browser.')
  }

  const salt = window.crypto.getRandomValues(new Uint8Array(16))
  const verifier = await deriveVerifier(password, salt, PASSWORD_ITERATIONS)
  accounts.push({
    email: normalizedEmail,
    salt: encodeBase64(salt),
    verifier: encodeBase64(verifier),
    iterations: PASSWORD_ITERATIONS,
  })

  window.localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts))
}

export async function authenticateLocalAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase()
  if (normalizedEmail === builtInCredentials.email) {
    return password === builtInCredentials.password
  }

  const account = loadAccounts().find((item) => item.email === normalizedEmail)
  if (!account) return false

  const actual = await deriveVerifier(password, decodeBase64(account.salt), account.iterations)
  return matchesVerifier(actual, decodeBase64(account.verifier))
}
