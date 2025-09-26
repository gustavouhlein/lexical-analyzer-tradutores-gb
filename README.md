# Analisador Léxico - Trabalho de Tradutores

- GUSTAVO GILLI UHLEIN
- MARCELO ORELLANA
- MARCELO STRACK DAROS
- WILLIAN ANDERSON SURIZ D’AMICO

Este projeto implementa um analisador léxico (lexer) para expressões aritméticas usando a ferramenta **Jison-Lex**. O lexer é capaz de reconhecer tokens básicos como números, identificadores, operadores aritméticos, parênteses e comentários.

## Funcionalidades

### Tokens Reconhecidos

- **Números inteiros** (`INT`): `123`, `0`, `9999`
- **Números decimais** (`FLOAT`): `3.14`, `1.25`, `0.5`
- **Identificadores** (`ID`): `a`, `var1`, `_temp`, `$value`, `AbC_123`
- **Operadores Aritméticos**:
  - `+` (`PLUS`)
  - `-` (`MINUS`)
  - `*` (`TIMES`)
  - `/` (`DIVIDE`)
- **Operador de Atribuição**:
  - `=` (`ASSIGN`)
- **Parênteses**:
  - `(` (`LPAREN`)
  - `)` (`RPAREN`)
- **Comentários** (ignorados):
  - Linha única: `// comentário até fim da linha`
  - Bloco: `/* comentário multi-linha */`
- **Espaços em branco** (ignorados): espaços, tabs, quebras de linha
- **Caracteres inválidos** (`INVALID`): qualquer caractere não reconhecido

## Estrutura do Projeto

```
app/
├── lexer.jisonlex    # Definição das regras léxicas
├── lexer.js          # Lexer gerado automaticamente
├── test.js           # Sistema de testes automatizado
├── test-cases/       # Pasta com casos de teste organizados
│   ├── 01_basico.txt           # Teste básico
│   ├── 02_operadores.txt       # Todos os operadores
│   ├── 03_parenteses.txt       # Parênteses
│   ├── 04_identificadores.txt  # Identificadores
│   ├── 05_comentarios.txt      # Comentários
│   ├── 06_espacos.txt          # Espaços em branco
│   ├── 07_numeros_grandes.txt  # Números grandes
│   ├── 08_complexo.txt         # Expressão complexa
│   ├── 09_erro_simples.txt     # Erro básico
│   ├── 10_erro_posicao.txt     # Erro com posição
│   ├── 11_atribuicao.txt       # Operador de atribuição
│   └── 12_decimais.txt         # Números decimais
└── README.md         # Este arquivo
```

## Como Executar

### Pré-requisitos

- **Node.js** instalado no sistema
- **jison-lex** (será instalado automaticamente via npx)

### Passo 1: Gerar o Lexer

Sempre que modificar o arquivo `lexer.jisonlex`, execute:

```bash
npx jison-lex lexer.jisonlex -o lexer.js
```

> **⚠️ Importante**: Após regenerar o lexer, você deve adicionar manualmente a seguinte linha no final do arquivo `lexer.js`:
> ```javascript
> if (typeof module !== "undefined" && module.exports) module.exports = lexer;
> ```
> Essa linha é necessária para que o lexer funcione corretamente com Node.js.

### Passo 2: Executar os Testes

**Executar todos os testes:**
```bash
node test.js
```

**Testar um arquivo específico:**
```bash
node test.js test-cases/01_basico.txt
node test.js caminho/para/seu_arquivo.txt
```

## Sistema de Testes Organizado

### Estrutura dos Testes

Os casos de teste estão organizados em arquivos separados na pasta `test-cases/`:

```
test-cases/
├── 01_basico.txt           # Tokens fundamentais
├── 02_operadores.txt       # Todos os operadores aritméticos
├── 03_parenteses.txt       # Parênteses e agrupamento
├── 04_identificadores.txt  # Variações de identificadores
├── 05_comentarios.txt      # Comentários de linha e bloco
├── 06_espacos.txt          # Espaços, tabs e quebras
├── 07_numeros_grandes.txt  # Números com muitos dígitos
├── 08_complexo.txt         # Expressão matemática real
├── 09_erro_simples.txt     # Caractere inválido básico
├── 10_erro_posicao.txt     # Erro com posicionamento preciso
├── 11_atribuicao.txt       # Operador de atribuição
└── 12_decimais.txt         # Números decimais
```

### Exemplo de Execução

**Saída do teste completo:**
```
==================================================
INICIANDO BATERIA DE TESTES LÉXICOS
Pasta: ./test-cases
==================================================
Encontrados 12 casos de teste

------------------------------
CASO: 01_basico
------------------------------
  INT [5:0] '2'
  PLUS [5:2] '+'
  ID [5:4] 'a'
  Análise concluída com sucesso! (3 tokens)

[... outros casos ...]

==================================================
RELATÓRIO FINAL DOS TESTES
==================================================
Total de testes: 12
Sucessos: 10
Falhas: 2
Total de tokens processados: 96
Taxa de sucesso: 83.3%
==================================================
```

### Adicionar Novos Testes

Para adicionar um novo caso de teste:

1. **Crie um arquivo** na pasta `test-cases/` com extensão `.txt`
2. **Nomeie seguindo o padrão**: `XX_nome_descritivo.txt`
3. **Adicione comentários explicativos** no início do arquivo
4. **Escreva o código** a ser testado

**Exemplo:**
```bash
# Criar novo teste
echo "// Teste de números decimais
x = 3.14" > test-cases/12_decimais.txt

# Executar apenas este teste
node test.js test-cases/12_decimais.txt
```

## Formato da Saída

Cada token é exibido no formato:
```
TOKEN_TYPE [linha:coluna] 'texto_reconhecido'
```

Onde:
- **TOKEN_TYPE**: tipo do token (INT, PLUS, ID, etc.)
- **linha:coluna**: posição no código fonte (começando em 1:0)
- **texto_reconhecido**: texto exato que foi reconhecido

## Personalização

### Adicionando Novos Tokens

Para adicionar novos tipos de tokens:

1. **Edite `lexer.jisonlex`** - adicione novas regras:
   ```
   "="                  return 'ASSIGN';
   [0-9]+\.[0-9]+       return 'FLOAT';
   ```

2. **Regenere o lexer**:
   ```bash
   npx jison-lex lexer.jisonlex -o lexer.js
   ```

3. **Atualize `test.js`** - adicione os casos no switch:
   ```javascript
   case "ASSIGN": console.log(tok("ASSIGN", lexer)); break;
   case "FLOAT":  console.log(tok("FLOAT", lexer)); break;
   ```


## Detalhes Técnicos

- **Ferramenta**: Jison-Lex 0.3.4
- **Linguagem**: JavaScript (Node.js)
- **Padrão de Tokens**: Expressões regulares
- **Tratamento de Erros**: Caracteres inválidos geram exceções com localização precisa
