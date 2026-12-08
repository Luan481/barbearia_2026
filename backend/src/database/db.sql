CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    data_nascimento DATE,
    tipo VARCHAR(20) DEFAULT 'CLIENTE',
    ativo BOOLEAN DEFAULT TRUE
);


CREATE TABLE servicos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    duracao INT NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE
);


CREATE TABLE horarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    barbeiro_id UUID NOT NULL,
    data DATE NOT NULL,
    hora TIME NOT NULL,
    disponivel BOOLEAN DEFAULT TRUE,

    FOREIGN KEY (barbeiro_id)
        REFERENCES usuarios(id)
);


CREATE TABLE agendamentos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cliente_id UUID NOT NULL,
    barbeiro_id UUID NOT NULL,
    data DATE NOT NULL,
    hora TIME NOT NULL,
    status VARCHAR(20) DEFAULT 'AGENDADO',
    valor DECIMAL(10,2) DEFAULT 0,

    FOREIGN KEY (cliente_id)
        REFERENCES usuarios(id),

    FOREIGN KEY (barbeiro_id)
        REFERENCES usuarios(id)
);


CREATE TABLE agendamento_servicos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    agendamento_id UUID NOT NULL,
    servico_id UUID NOT NULL,
    preco DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (agendamento_id)
        REFERENCES agendamentos(id),

    FOREIGN KEY (servico_id)
        REFERENCES servicos(id)
);


CREATE TABLE produtos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    estoque INT DEFAULT 0,
    ativo BOOLEAN DEFAULT TRUE
);


CREATE TABLE vendas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cliente_id UUID,
    data TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    valor_total DECIMAL(10,2) DEFAULT 0,
    forma_pagamento VARCHAR(30),

    FOREIGN KEY (cliente_id)
        REFERENCES usuarios(id)
);


CREATE TABLE venda_itens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    venda_id UUID NOT NULL,
    produto_id UUID NOT NULL,
    quantidade INT NOT NULL,
    preco DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (venda_id)
        REFERENCES vendas(id),

    FOREIGN KEY (produto_id)
        REFERENCES produtos(id)
);


CREATE TABLE planos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL,
    quantidade_cortes INT NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE
);


CREATE TABLE assinaturas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cliente_id UUID NOT NULL,
    plano_id UUID NOT NULL,
    data_inicio DATE NOT NULL,
    data_fim DATE,
    cortes_utilizados INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'ATIVA',

    FOREIGN KEY (cliente_id)
        REFERENCES usuarios(id),

    FOREIGN KEY (plano_id)
        REFERENCES planos(id)
);


CREATE TABLE beneficios_aniversario (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    cliente_id UUID NOT NULL,
    ano INT NOT NULL,
    utilizado BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (cliente_id)
        REFERENCES usuarios(id),

    UNIQUE (cliente_id, ano)
);

INSERT INTO servicos (nome, descricao, duracao, preco, ativo) VALUES
    ('Corte clássico', 'Tesoura e máquina, acabamento na navalha.', 45, 60.00, TRUE),
    ('Barba completa', 'Toalha quente, óleo e navalha.', 30, 45.00, TRUE),
    ('Corte + barba', 'O combo completo, sem pressa.', 75, 95.00, TRUE),
    ('Acabamento', 'Ajuste de contorno entre cortes.', 20, 25.00, TRUE),
    ('Sobrancelha', 'Alinhamento na navalha.', 15, 20.00, TRUE),
    ('Coloração', 'Cobertura de grisalhos, tom natural.', 45, 70.00, TRUE);

INSERT INTO produtos (nome, preco, estoque, ativo) VALUES
    ('Pomada Modeladora Efeito Matte', 45.00, 15, TRUE),
    ('Pomada Efeito Molhado', 42.00, 12, TRUE),
    ('Óleo para Barba', 38.00, 10, TRUE),
    ('Balm Hidratante para Barba', 40.00, 10, TRUE),
    ('Shampoo Anticaspa Masculino', 35.00, 8, TRUE),
    ('Minoxidil Tópico 5%', 65.00, 6, TRUE),
    ('Água Mineral 500ml', 5.00, 30, TRUE),
    ('Refrigerante Lata 350ml', 7.00, 24, TRUE),
    ('Energético Lata 250ml', 12.00, 18, TRUE),
    ('Cerveja Long Neck', 12.00, 24, TRUE),
    ('Cerveja Artesanal IPA', 18.00, 12, TRUE);

INSERT INTO usuarios (nome, email, senha, tipo, ativo) VALUES
    ('Administrador', 'admin@forja.com', '$2b$10$U4wMGIZURkKzWniqHEMm5e35F4/TqA0QAp7XFO.MZpRVBemznXNZ6', 'ADM', TRUE);
