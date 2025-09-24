%lex
%%

/* Espaços e quebras de linha */
[ \t\f\r]+                  /* ignora */
\n+                         /* ignora; yylineno/yylloc avançam */

/* Comentários */
\/\/[^\n]*                  /* ignora // até fim da linha */
\/\*([^*]|\*+[^/])*\*\/     /* ignora comentários de bloco */

/* Literais e Identificadores */
[0-9]+\.[0-9]+           return 'FLOAT';
[0-9]+                   return 'INT';
[A-Za-z_$][A-Za-z0-9_$]* return 'ID';

/* Operadores Aritméticos */
"+"                       return 'PLUS';
"-"                       return 'MINUS';
"*"                       return 'TIMES';
"/"                       return 'DIVIDE';

/* Operador de Atribuição */
"="                       return 'ASSIGN';

/* Parênteses (essenciais para ordem de operações) */
"("                       return 'LPAREN';  // Left Parenthesis
")"                       return 'RPAREN';  // Right Parenthesis

/* ------------------------------------ */


/* Fim da entrada */
<<EOF>>                   return 'EOF';

/* Qualquer outra coisa */
.                         return 'INVALID';

%%