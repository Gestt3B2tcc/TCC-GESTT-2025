create database GESTT;
use GESTT;

create table Usuario(
ID INT NOT NULL PRIMARY KEY auto_increment,
Nome varchar(50) not null,
Senha varchar(20) not null,
email varchar(50) not null,
telefone varchar(15) not null,
ValorBancario decimal(10,2) not null
);

create table Contas(
IdConta INT NOT NULL PRIMARY KEY,
NomeConta varchar(75) not null,
ValorConta INT NOT NULL
);

create table SaldoGeral(
SaldoRestante decimal(10,2) not null,
SaldoNegativo decimal(10,2) not null,
SaldoPositivo decimal(10,2) not null,
SaldoMeta double not null,
GastosRecentes double not null
);

CREATE TABLE CategoriasdeTransações (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    Nome VARCHAR(50) NOT NULL,
    Descricao VARCHAR(255)
);

CREATE TABLE MetasFinanceiras (
    ID INT AUTO_INCREMENT PRIMARY KEY,
    UsuarioID INT NOT NULL,
    Descricao VARCHAR(100) NOT NULL,
    ValorMeta DECIMAL(10,2) NOT NULL,
    DataLimite DATE,
    Concluida BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (UsuarioID) REFERENCES Usuario(ID)
);

insert into Usuario (Nome, Senha, email, telefone, ValorBancario) values
('Mateus', 'Mateuszinho123', 'mateus@gmail.com', 1699939456, 2000.00);

select * from Usuario;

drop table Usuario;