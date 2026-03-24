/**
 * Função responsável por criar o hash da senha combiando com um Pepper global.
 * O Salt é gerenciado intrinsecamente pela própria lib do argon2.
 */
export declare function hashPassword(plainPassword: string): Promise<string>;
/**
 * Verifica a senha raw contra o hash do banco de dados, aplicando o mesmo pepper.
 */
export declare function verifyPassword(plainPassword: string, hash: string): Promise<boolean>;
//# sourceMappingURL=authService.d.ts.map