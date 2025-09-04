export class Endereco {
constructor(estado, cidade, rua, numero) {
this.estado = estado;
this.cidade = cidade;
this.rua = rua;
this.numero = numero;
}

getEstadoMaiusculo = () => this.estado.toUpperCase();
getEstadoMinusculo = () => this.estado.toLowerCase();
getCidadeMaiusculo = () => this.cidade.toUpperCase();
getCidadeMinusculo = () => this.cidade.toLowerCase();
getRuaMaiusculo = () => this.rua.toUpperCase();
getRuaMinusculo = () => this.rua.toLowerCase();
}

export class Telefone {
constructor(ddd, numero) {
this.ddd = ddd;
this.numero = numero;
}

getDddMaiusculo = () => String(this.ddd).toUpperCase();
getDddMinusculo = () => String(this.ddd).toLowerCase();
getNumeroMaiusculo = () => String(this.numero).toUpperCase();
getNumeroMinusculo = () => String(this.numero).toLowerCase();
}

export class Cliente {
#cpf;
constructor(nome, endereco, cpf, telefones = []) {
this.nome = nome;
this.endereco = endereco;
this.telefones = new Set();
this.#cpf = cpf;
telefones.forEach(t => this.telefones.add(t));
}

get cpf() {
return this.#cpf;
}

getNomeMaiusculo = () => this.nome.toUpperCase();
getNomeMinusculo = () => this.nome.toLowerCase();
getEnderecoCompletoMaiusculo = () =>
`${this.endereco.getEstadoMaiusculo()}, ${this.endereco.getCidadeMaiusculo()}, ${this.endereco.getRuaMaiusculo()}, ${this.endereco.numero}`;
getEnderecoCompletoMinusculo = () =>
`${this.endereco.getEstadoMinusculo()}, ${this.endereco.getCidadeMinusculo()}, ${this.endereco.getRuaMinusculo()}, ${this.endereco.numero}`;
}

export class Empresa {
#cnpj;
constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
this.razaoSocial = razaoSocial;
this.nomeFantasia = nomeFantasia;
this.endereco = endereco;
this.#cnpj = cnpj;
this.clientes = new Set();
this.telefones = new Set();
}

get cnpj() {
  return this.#cnpj;
}

getRazaoSocialMaiusculo = () => this.razaoSocial.toUpperCase();
getRazaoSocialMinusculo = () => this.razaoSocial.toLowerCase();
getNomeFantasiaMaiusculo = () => this.nomeFantasia.toUpperCase();
getNomeFantasiaMinusculo = () => this.nomeFantasia.toLowerCase();

detalhe() {
let resultado = `Razão Social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\n`;
this.clientes.forEach(cliente => {resultado += `Nome: ${cliente.nome}\n`;
resultado += `Estado: ${cliente.endereco.estado} cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}\n`;
cliente.telefones.forEach(telefone => {resultado += `ddd: ${telefone.ddd} numero: ${telefone.numero}\n`;});});
return resultado;
}
}