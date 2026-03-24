import { Request, Response } from 'express';
import { hashPassword, verifyPassword } from '../services/authService';
import prisma from '../config/database';

type TransactionClient = Parameters<Parameters<typeof prisma.$transaction>[0]>[0];

export const register = async (req: Request, res: Response) => {
  try {
    const { nome, cpf, email, login, password } = req.body;
    
    // Define o perfil padrão para todo novo cadastro
    const profiles = ['USER'];

    // 1. Validar se o usuário já existe
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ cpf }, { email }, { login }]
      }
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Usuário (CPF, Email ou Login) já cadastrado.' });
    }

    // 2. Hash da senha
    const hashedPassword = await hashPassword(password);

    // 3. Cadastrar Usuário e associar/criar Perfis em uma transaction
    const newUser = await prisma.$transaction(async (tx: TransactionClient) => {
      // Cria o user
      const user = await tx.user.create({
        data: {
          nome,
          cpf,
          email,
          login,
          password_hash: hashedPassword
        }
      });

      // Lida com os perfis informados no array profiles (ex: ['ADMIN', 'USER'])
      if (profiles && profiles.length > 0) {
        for (const profileName of profiles) {
          // Busca ou cria o profile por nome
          const profile = await tx.profile.upsert({
            where: { name: profileName },
            update: {},
            create: { name: profileName }
          });

          // Associa na tabela N:N
          await tx.userProfile.create({
            data: {
              user_id: user.id,
              profile_id: profile.id
            }
          });
        }
      }

      return user;
    });

    return res.status(201).json({ 
      message: 'Usuário criado com sucesso', 
      user: { id: newUser.id, login: newUser.login, email: newUser.email }
    });

  } catch (error) {
    console.error('Erro no registro:', error);
    return res.status(500).json({ error: 'Erro interno no servidor' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { login, password } = req.body;

    // Busca o usuário logando pelo login único, incluindo os perfis atrelados
    const user = await prisma.user.findUnique({
      where: { login },
      include: {
        profiles: {
          include: {
            profile: true
          }
        }
      }
    });

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Verifica a senha enviada
    const isPasswordValid = await verifyPassword(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Se chegou até aqui, login é sucesso. Retorna um token ou dados do usuário.
    // (Poderíamos anexar um JWT aqui se preferir)
    const userProfiles = user.profiles.map((up: any) => up.profile.name);

    return res.status(200).json({
      message: 'Login bem sucedido',
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        login: user.login,
        profiles: userProfiles
      }
    });

  } catch (error) {
    console.error('Erro no login:', error);
    return res.status(500).json({ error: 'Erro interno no servidor' });
  }
};
