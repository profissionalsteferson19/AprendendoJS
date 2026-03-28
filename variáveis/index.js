/*      Variáveis
    Variáveis são "caixas" onde podemos armazenar informações que podem variar, ou seja 
podem ter qualquer tipo de valor.

    No Javascript temos 3 tipos de palavras-chaves para variáveis:

-> var
    Var tem escopo de função que permite a declaração e retribuição de valores.

    exp.1
    var x = 10;
    {
        var x = 2;
    }
    console.log(x); // 2

-> let
    Let tem escopo de blocos que permite a reatribuição de valores.

    exp.1
    let pessoa = "steferson"
    let pessoa = "joão"
    console.log(pessoa) // SyntaxError: Identifier 'pessoa' has already been declared

    exp.2
    let x = 10;
    {
        let x = 2;
    }
    console.log(x) // 10

    -> const
    const tem escopo de blocos e declara uma variável de valor constatnte, que
    não pode ser alterada após a atribuição inicial.

    exp.1
    const x = 10;
    {
        const x = 2;
    }
    const x = 5;
    console.log(x) // SyntaxError: Identifier 'x' has already been declared
*/