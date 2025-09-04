import { Empresa, Cliente, Endereco, Telefone } from './entidades.js';

let enderecoEmpresa = new Endereco('São Paulo', 'São José dos Campos', 'Rua Sebastião Humel', '123');
let empresa1 = new Empresa('ABC LTDA', 'Mercado Online', '98.765.432/0001-21', enderecoEmpresa);

empresa1.telefones.add(new Telefone('12', '98877-6655'));
empresa1.telefones.add(new Telefone('11', '91122-3344'));
empresa1.clientes.add(new Cliente('João',new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '987'),'111.222.333-44',[new Telefone('12', '99999-9999'), new Telefone('12', '99999-9998')]));
empresa1.clientes.add(new Cliente('Gabriel',new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', '412'),'222.333.444-55',[new Telefone('12', '88888-8888'), new Telefone('12', '88888-8887')]));
empresa1.clientes.add(new Cliente('Barbara',new Endereco('SP', 'São José dos Campos', 'Av São João', '789'),'333.444.555-66',[new Telefone('12', '77777-7777'), new Telefone('12', '77777-7776')]));
empresa1.clientes.add(new Cliente('Márcia',new Endereco('SP', 'São José dos Campos', 'Av Andromeda', '452'),'444.555.666-77',[new Telefone('12', '66666-6666'), new Telefone('12', '66666-6665')]));
empresa1.clientes.add(new Cliente('Luan',new Endereco('SP', 'Queluz', 'Rua Gamma', '55'),'555.666.777-88',[new Telefone('12', '55555-5555'), new Telefone('12', '55555-5554')]));

console.log(empresa1.detalhe());