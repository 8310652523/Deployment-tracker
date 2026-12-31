export function checkCredentials({ email, password } = {}) {
  if (typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email)) return 'Enter a valid email';
  if (typeof password !== 'string' || password.length < 8) return 'Password needs at least 8 characters';
  return null;
}
