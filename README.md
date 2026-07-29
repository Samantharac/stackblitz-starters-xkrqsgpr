# Exercício Integrador 01 – Sistema Acadêmico

## Questões Teóricas

### 1. Qual a diferença entre módulo e classe?

Módulo é um arquivo JavaScript utilizado para organizar e reutilizar código por meio de require e module.exports. Classe é um modelo utilizado para criar objetos com atributos e métodos.

---

### 2. Por que utilizar encapsulamento?

Para proteger os atributos da classe, impedindo que sejam alterados diretamente. As modificações ocorrem apenas por meio de métodos que podem realizar validações, tornando o sistema mais seguro e organizado.

---

### 3. Qual a vantagem de reutilizar funções em uma biblioteca?

Evitar duplicação de código, facilitando a manutenção do sistema e permitindo que uma mesma função seja utilizada em diferentes partes do projeto.

---

### 4. Para que serve `super`?

É utilizado para acessar o construtor ou os métodos da classe pai.

---

### 5. Qual a diferença entre herança e sobrescrita?

**Herança** permite que uma classe filha reutilize atributos e métodos de uma classe pai. **Sobrescrita** ocorre quando a classe filha redefine um método herdado para alterar seu comportamento.

---

### 6. Por que a validação do e-mail deve ocorrer dentro de `setEmail()` utilizando a biblioteca?

A biblioteca é responsável apenas por verificar se o e-mail é válido. O método setEmail() continua responsável por alterar o atributo privado da classe, preservando o encapsulamento e garantindo que apenas e-mails válidos sejam armazenados.

---

### 7. Em quais situações utilizar `&&` e `||`?

O operador `&&` é utilizado quando todas as condições precisam ser verdadeiras para que a expressão retorne `true`.

Exemplo:

```javascript
idade >= 18 && possuiCNH
```

O operador `||` (OU lógico) é utilizado quando basta que uma das condições seja verdadeira.

Exemplo:

```javascript
usuario === "admin" || usuario === "gerente"
```
