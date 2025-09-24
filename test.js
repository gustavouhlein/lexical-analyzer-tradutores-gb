/**
 * PROGRAMA DE TESTE PARA O ANALISADOR LÉXICO
 *
 * Este arquivo testa o lexer gerado pelo jison-lex,
 * executando casos de teste organizados em arquivos separados.
 * Cada arquivo na pasta 'test-cases' é processado automaticamente.
 */

const fs = require("fs");
const path = require("path");

// === CONFIGURAÇÕES DE TESTE ===
const TEST_CONFIG = {
    // Pasta com casos de teste
    TEST_CASES_DIR: "./test-cases",

    // Extensões de arquivo aceitas
    VALID_EXTENSIONS: [".txt"],

    // Linha inicial (1-based)
    INITIAL_LINE_DISPLAY: 1,

    // Coluna inicial (0-based)
    INITIAL_COLUMN: 0,

    // Token que indica fim da análise
    EOF_TOKEN: "EOF",

    // Separadores visuais
    SEPARATOR: "=".repeat(50),
    MINI_SEPARATOR: "-".repeat(30)
};

// === TOKENS RECONHECIDOS ===
const TOKEN_TYPES = {
    // Valores
    INT: "INT",           // Números inteiros
    FLOAT: "FLOAT",       // Números decimais
    ID: "ID",             // Identificadores

    // Operadores
    PLUS: "PLUS",         // +
    MINUS: "MINUS",       // -
    TIMES: "TIMES",       // *
    DIVIDE: "DIVIDE",     // /
    ASSIGN: "ASSIGN",     // =

    // Delimitadores
    LPAREN: "LPAREN",     // (
    RPAREN: "RPAREN",     // )

    // Controle
    INVALID: "INVALID"    // Caracteres não reconhecidos
};

// Importa o lexer gerado
const lexer = require("./lexer");

/**
 * Formata informações de um token para exibição
 * @param {string} tokenName - Nome do tipo do token
 * @param {object} lexerInstance - Instância do lexer atual
 * @return {string} String formatada com informações do token
 */
function formatToken(tokenName, lexerInstance) {
    // Calcula linha (1-based para display)
    const line = (lexerInstance.yylineno != null ?
        lexerInstance.yylineno + TEST_CONFIG.INITIAL_LINE_DISPLAY :
        TEST_CONFIG.INITIAL_LINE_DISPLAY);

    // Obtém coluna (0-based)
    const col = (lexerInstance.yylloc && lexerInstance.yylloc.first_column != null ?
        lexerInstance.yylloc.first_column :
        TEST_CONFIG.INITIAL_COLUMN);

    // Obtém texto reconhecido
    const recognizedText = lexerInstance.yytext;

    return `${tokenName} [${line}:${col}] '${recognizedText}'`;
}

/**
 * Executa análise léxica de um caso de teste
 * @param {string} testName - Nome identificador do teste
 * @param {string} inputString - String a ser analisada
 * @return {object} Resultado do teste com estatísticas
 */
function runTestCase(testName, inputString) {
    console.log(`\n${TEST_CONFIG.MINI_SEPARATOR}`);
    console.log(`CASO: ${testName}`);
    console.log(`${TEST_CONFIG.MINI_SEPARATOR}`);

    const stats = {
        tokens: 0,
        success: false,
        error: null
    };

    // Configura entrada no lexer
    lexer.setInput(inputString);

    try {
        let currentToken;

        // Loop principal de análise léxica
        while ((currentToken = lexer.lex()) !== TEST_CONFIG.EOF_TOKEN) {
            stats.tokens++;

            // Processa cada tipo de token
            switch (currentToken) {
                // === TOKENS DE VALORES ===
                case TOKEN_TYPES.INT:
                    console.log(`  ${formatToken("INT", lexer)}`);
                    break;

                case TOKEN_TYPES.FLOAT:
                    console.log(`  ${formatToken("FLOAT", lexer)}`);
                    break;

                case TOKEN_TYPES.ID:
                    console.log(`  ${formatToken("ID", lexer)}`);
                    break;

                // === OPERADORES ARITMÉTICOS ===
                case TOKEN_TYPES.PLUS:
                    console.log(`  ${formatToken("PLUS", lexer)}`);
                    break;

                case TOKEN_TYPES.MINUS:
                    console.log(`  ${formatToken("MINUS", lexer)}`);
                    break;

                case TOKEN_TYPES.TIMES:
                    console.log(`  ${formatToken("TIMES", lexer)}`);
                    break;

                case TOKEN_TYPES.DIVIDE:
                    console.log(`  ${formatToken("DIVIDE", lexer)}`);
                    break;

                case TOKEN_TYPES.ASSIGN:
                    console.log(`  ${formatToken("ASSIGN", lexer)}`);
                    break;

                // === DELIMITADORES ===
                case TOKEN_TYPES.LPAREN:
                    console.log(`  ${formatToken("LPAREN", lexer)}`);
                    break;

                case TOKEN_TYPES.RPAREN:
                    console.log(`  ${formatToken("RPAREN", lexer)}`);
                    break;

                // === TRATAMENTO DE ERROS ===
                case TOKEN_TYPES.INVALID:
                    const errorLine = (lexer.yylineno != null ?
                        lexer.yylineno + TEST_CONFIG.INITIAL_LINE_DISPLAY :
                        TEST_CONFIG.INITIAL_LINE_DISPLAY);

                    const errorCol = (lexer.yylloc && lexer.yylloc.first_column != null ?
                        lexer.yylloc.first_column :
                        TEST_CONFIG.INITIAL_COLUMN);

                    throw new Error(
                        `Caractere inválido '${lexer.yytext}' em [${errorLine}:${errorCol}]`
                    );

                // === TOKENS FUTUROS ===
                default:
                    // Para tokens que podem ser adicionados no futuro
                    console.log(`  ${formatToken(currentToken, lexer)}`);
                    break;
            }
        }

        stats.success = true;
        console.log(`  Análise concluída com sucesso! (${stats.tokens} tokens)`);

    } catch (error) {
        stats.error = error.message;
        console.log(`  ❌ Erro detectado: ${error.message}`);
    }

    return stats;
}

/**
 * Lê todos os arquivos de teste da pasta e executa análise
 * @return {object} Estatísticas gerais dos testes
 */
function runAllTests() {
    console.log(`\n${TEST_CONFIG.SEPARATOR}`);
    console.log(`INICIANDO BATERIA DE TESTES LÉXICOS`);
    console.log(`Pasta: ${TEST_CONFIG.TEST_CASES_DIR}`);
    console.log(`${TEST_CONFIG.SEPARATOR}`);

    const globalStats = {
        totalTests: 0,
        successfulTests: 0,
        failedTests: 0,
        totalTokens: 0,
        errors: []
    };

    try {
        // Verifica se a pasta existe
        if (!fs.existsSync(TEST_CONFIG.TEST_CASES_DIR)) {
            throw new Error(`Pasta de testes '${TEST_CONFIG.TEST_CASES_DIR}' não encontrada`);
        }

        // Lê arquivos da pasta
        const files = fs.readdirSync(TEST_CONFIG.TEST_CASES_DIR)
            .filter(file => TEST_CONFIG.VALID_EXTENSIONS.some(ext => file.endsWith(ext)))
            .sort(); // Ordena arquivos para execução consistente

        if (files.length === 0) {
            console.log("Nenhum arquivo de teste encontrado");
            return globalStats;
        }

        console.log(`Encontrados ${files.length} casos de teste`);

        // Processa cada arquivo de teste
        files.forEach(filename => {
            const filePath = path.join(TEST_CONFIG.TEST_CASES_DIR, filename);

            try {
                // Lê conteúdo do arquivo
                const fileContent = fs.readFileSync(filePath, "utf8");

                // Executa teste
                const testName = path.basename(filename, path.extname(filename));
                const testResult = runTestCase(testName, fileContent);

                // Atualiza estatísticas
                globalStats.totalTests++;
                globalStats.totalTokens += testResult.tokens;

                if (testResult.success) {
                    globalStats.successfulTests++;
                } else {
                    globalStats.failedTests++;
                    globalStats.errors.push({
                        file: filename,
                        error: testResult.error
                    });
                }

            } catch (fileError) {
                console.log(`  ❌ Erro ao processar arquivo '${filename}': ${fileError.message}`);
                globalStats.totalTests++;
                globalStats.failedTests++;
                globalStats.errors.push({
                    file: filename,
                    error: fileError.message
                });
            }
        });

    } catch (error) {
        console.error(`❌ Erro fatal: ${error.message}`);
        return globalStats;
    }

    // Exibe relatório final
    console.log(`\n${TEST_CONFIG.SEPARATOR}`);
    console.log(`RELATÓRIO FINAL DOS TESTES`);
    console.log(`${TEST_CONFIG.SEPARATOR}`);
    console.log(`Total de testes: ${globalStats.totalTests}`);
    console.log(`Sucessos: ${globalStats.successfulTests}`);
    console.log(`Falhas: ${globalStats.failedTests}`);
    console.log(`Total de tokens processados: ${globalStats.totalTokens}`);

    if (globalStats.errors.length > 0) {
        console.log(`\nERROS ENCONTRADOS:`);
        globalStats.errors.forEach(error => {
            console.log(`  ${error.file}: ${error.error}`);
        });
    }

    const successRate = globalStats.totalTests > 0
        ? (globalStats.successfulTests / globalStats.totalTests * 100).toFixed(1)
        : 0;

    console.log(`\nTaxa de sucesso: ${successRate}%`);
    console.log(`${TEST_CONFIG.SEPARATOR}`);

    return globalStats;
}

// ========================================
// === EXECUÇÃO PRINCIPAL ===
// ========================================

// Verifica se foi fornecido um arquivo específico via linha de comando
const specificTestFile = process.argv[2];

if (specificTestFile) {
    // Testa arquivo específico
    console.log(`Testando arquivo específico: ${specificTestFile}`);

    try {
        if (fs.existsSync(specificTestFile)) {
            const fileContent = fs.readFileSync(specificTestFile, "utf8");
            const testName = path.basename(specificTestFile, path.extname(specificTestFile));
            runTestCase(testName, fileContent);
        } else {
            console.error(`❌ Arquivo '${specificTestFile}' não encontrado`);
        }
    } catch (error) {
        console.error(`❌ Erro ao processar '${specificTestFile}': ${error.message}`);
    }
} else {
    // Executa todos os testes da pasta
    runAllTests();
}