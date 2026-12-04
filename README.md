# Bus Pass Admin — Transporte Escolar de Irará

Site público com as linhas e horários dos ônibus escolares e área administrativa protegida por login.

## O que já está pronto

- Build configurada para a **Vercel** (`.vercel/output` é gerado automaticamente).
- Lista pública de linhas, horários, itinerários, escolas e motoristas.
- Login e cadastro de administrador.
- Cadastro, edição, ativação e exclusão de linhas.
- Banco de dados e regras de acesso em `supabase/migrations/`.
- Arquivo `.env.example` com as variáveis necessárias, sem nenhuma chave real.

## 1. Subir no GitHub

Crie um repositório vazio em <https://github.com/new>, por exemplo `bus-pass-admin`.

Extraia este ZIP e, dentro da pasta do projeto, rode:

```bash
git init
git add .
git commit -m "Publica o Bus Pass Admin"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/bus-pass-admin.git
git push -u origin main
```

Troque `SEU-USUARIO` pelo seu usuário do GitHub. Se você criou outro nome de repositório, troque também `bus-pass-admin` no endereço.

O arquivo `.gitignore` já impede o envio de `.env`, chaves locais, dependências e arquivos de build.

## 2. Publicar na Vercel

1. Entre em <https://vercel.com/new> com a mesma conta conectada ao GitHub.
2. Selecione o repositório `bus-pass-admin` e clique em **Import**.
3. Não precisa criar `vercel.json` nem mudar a pasta de saída: a configuração em `vite.config.ts` gera o formato que a Vercel reconhece.
4. Antes de publicar, abra **Environment Variables** e cadastre as quatro variáveis abaixo para **Production**, **Preview** e **Development**:

| Nome | Valor |
| --- | --- |
| `VITE_SUPABASE_URL` | Endereço do projeto no Lovable Cloud |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública (`sb_publishable_...`) |
| `SUPABASE_URL` | O mesmo endereço usado acima |
| `SUPABASE_PUBLISHABLE_KEY` | A mesma chave pública usada acima |

Use os dados do **mesmo projeto do Lovable Cloud que o site já utiliza**. Assim, as linhas cadastradas e os logins continuam funcionando. Não é necessário colocar uma chave secreta na Vercel para este site.

5. Clique em **Deploy**.

Depois de cada `git push` na branch `main`, a Vercel publica uma nova versão automaticamente.

## 3. Conferir depois da publicação

Abra o endereço gerado pela Vercel e confira:

- A página inicial mostra as linhas ativas.
- O botão **Admin** abre o login.
- Após entrar, uma conta de administrador consegue cadastrar e editar uma linha.

Se a página abrir sem linhas, confira os quatro nomes e valores das variáveis na Vercel e faça um novo deploy.

## Rodar no computador

Requer Bun e Node.js 22 ou superior.

```bash
bun install
cp .env.example .env
```

Preencha `.env` com o endereço e a chave pública do Lovable Cloud e rode:

```bash
bun run dev
```

Para testar a build de produção:

```bash
bun run build
```

## Estrutura principal

- `src/routes/index.tsx`: página pública.
- `src/routes/auth.tsx`: entrada e cadastro.
- `src/routes/_authenticated/admin.tsx`: painel administrativo.
- `src/styles.css`: cores e aparência.
- `supabase/migrations/`: estrutura e regras dos dados.

## Tecnologias

TanStack Start, React, TypeScript, Tailwind CSS, Nitro e Lovable Cloud.
