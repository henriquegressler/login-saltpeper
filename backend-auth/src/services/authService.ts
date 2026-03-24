import argon2 from 'argon2';

const PEPPER = process.env.PEPPER_SECRET;

if (!PEPPER) {
  throw new Error('PEPPER_SECRET environment variable is not defined. Security fallback is not allowed.');
}

/**
 * Função responsável por criar o hash da senha combiando com um Pepper global.
 * O Salt é gerenciado intrinsecamente pela própria lib do argon2.
 */
export async function hashPassword(plainPassword: string): Promise<string> {
  const passwordWithPepper = plainPassword + PEPPER;
  
  // Utilizando o Argon2id (Recomendado pela OWASP)
  return await argon2.hash(passwordWithPepper, {
    type: argon2.argon2id,
  });
}

/**
 * Verifica a senha raw contra o hash do banco de dados, aplicando o mesmo pepper.
 */
export async function verifyPassword(plainPassword: string, hash: string): Promise<boolean> {
  const passwordWithPepper = plainPassword + PEPPER;
  
  return await argon2.verify(hash, passwordWithPepper);
}
