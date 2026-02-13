🚀 Projeto TW Cadastro - Full Stack
Este projeto faz parte de um teste técnico para a vaga de estágio, consistindo em um sistema de cadastro de clientes e produtos com relacionamento entre as entidades.

🛠️ Tecnologias Utilizadas
Front-end: React 18 com Vite e TypeScript.

Back-end: ASP.NET Core Web API (.NET 6).

ORM: Entity Framework Core para mapeamento objeto-relacional.

Banco de Dados: SQL Server.

📂 Estrutura do Projeto
/src: Código-fonte do Front-end em React.

/Controllers: Endpoints da API para Clientes e Produtos.

/Models: Classes que representam as entidades de negócio.

/Data: Contexto do Banco de Dados (DbContext).

/database: Script SQL para criação de tabelas e carga inicial.

⚙️ Como Configurar e Rodar
1. Banco de Dados
Abra o SQL Server Management Studio (SSMS).

Execute o script localizado em ./database/script_criacao.sql para criar o banco de dados e as tabelas.

2. Back-end (.NET)
Certifique-se de ter o SDK do .NET 6 instalado.

No arquivo appsettings.json, ajuste a ConnectionString se necessário.

No terminal, execute:

Bash
dotnet run
3. Front-end (React)
Navegue até a raiz do projeto.

Instale as dependências e inicie:

Bash
npm install
npm run dev
🌟 Diferenciais Implementados
Sequência Numérica: IDs de clientes gerados de forma sequencial (1, 2, 3...).

Relacionamento: Vinculação obrigatória de produtos a clientes existentes.

CORS: Configurado para permitir a comunicação entre Front e Back.

Clean Code: Código organizado seguindo padrões de mercado (PascalCase, DataAnnotations).