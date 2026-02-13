CREATE TABLE Clientes (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Nome VARCHAR(100) NOT NULL,
    Sobrenome VARCHAR(100) NOT NULL,
    Email VARCHAR(150) NOT NULL,
    DataCadastro DATETIME DEFAULT GETDATE(),
    Ativo BIT DEFAULT 1
);


CREATE TABLE Produtos (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Nome VARCHAR(100) NOT NULL,
    Valor DECIMAL(18, 2) NOT NULL,
    Disponivel BIT DEFAULT 1,
    ClienteId INT NOT NULL,
    CONSTRAINT FK_Produto_Cliente FOREIGN KEY (ClienteId) REFERENCES Clientes(Id)
);


INSERT INTO Clientes (Nome, Sobrenome, Email, DataCadastro, Ativo) 
VALUES ('Afonso', 'teste', 'afonso@targetwork.com.br', '2021-03-23 15:13:31', 1);

INSERT INTO Produtos (Nome, Valor, Disponivel, ClienteId) 
VALUES ('Chocolate', 100.00, 1, 1), ('Banana', 95.00, 1, 1);