const post = { titulo: "introducao ao JS" };
const curso = {
  nome: "Desenvolvimento de Sistemas",
  duracao: "4 semestres",
  abreviacao: "DS",
};
const copiaPost = post;
const nome = "Gustavo Victor";

copiaPost.titulo = "Aprendendo React";

console.log(post.titulo);

console.log(`Olá, ${nome}! Seja bem-vindo ao curso ${curso.nome}`);

const soma = () => {
  let a = 5;
  let b = 5;
  let soma = a + b;

  console.log(soma);
};

soma();

const filme = {
    nome: "Shrek 2",
}

filme.nome = "Interestelar"

console.log(filme.nome);



let contador = 0;

function incrementar() {
    contador++;

    document.getElementById("contador").innerText = contador;
};

const cumprimentar = (nome) => {
    return "Olá, " + nome + "!";

} 
console.log(cumprimentar("Gustavo Victor"));
