import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from './livro.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  livros: Livro[] = [
  {
    isbn: '123',
    titulo: 'A tecnologia da Inovação',
    sinopse: 'Livro de Tecnologia Moderna',
    pagina: '198',
    data_lancamento: '19/08/2025',
    autor: [
      { nome: 'Cleiton Mata Rato', email: 'cleitonmatarato@gmail.com' }
    ],
    categoria: [
      { nome: 'Tecnologias' }
    ],
    editora: { nome: 'Saraiva', site: 'editorasaraiva.com' }
  },
  {
    isbn: '124',
    titulo: 'Inteligência Artificial na Prática',
    sinopse: 'Aplicações reais de IA',
    pagina: '250',
    data_lancamento: '10/01/2024',
    autor: [{ nome: 'Mariana Silva', email: 'mariana@email.com' }],
    categoria: [{ nome: 'Tecnologias' }],
    editora: { nome: 'Novatec', site: 'novatec.com.br' }
  },
  {
    isbn: '125',
    titulo: 'O Futuro da Computação',
    sinopse: 'Tendências tecnológicas',
    pagina: '300',
    data_lancamento: '05/03/2023',
    autor: [{ nome: 'Carlos Souza', email: 'carlos@email.com' }],
    categoria: [{ nome: 'Tecnologias' }],
    editora: { nome: 'Alta Books', site: 'altabooks.com.br' }
  },
  {
    isbn: '126',
    titulo: 'Introdução ao JavaScript',
    sinopse: 'Guia completo para iniciantes',
    pagina: '180',
    data_lancamento: '12/07/2022',
    autor: [{ nome: 'Fernanda Lima', email: 'fernanda@email.com' }],
    categoria: [{ nome: 'Programação' }],
    editora: { nome: 'Casa do Código', site: 'casadocodigo.com.br' }
  },
  {
    isbn: '127',
    titulo: 'Banco de Dados Modernos',
    sinopse: 'SQL e NoSQL explicados',
    pagina: '220',
    data_lancamento: '20/09/2021',
    autor: [{ nome: 'Rafael Mendes', email: 'rafael@email.com' }],
    categoria: [{ nome: 'Dados' }],
    editora: { nome: 'Novatec', site: 'novatec.com.br' }
  },
  {
    isbn: '128',
    titulo: 'Desenvolvimento Web Completo',
    sinopse: 'Front-end e Back-end',
    pagina: '350',
    data_lancamento: '11/11/2020',
    autor: [{ nome: 'Juliana Castro', email: 'juliana@email.com' }],
    categoria: [{ nome: 'Programação' }],
    editora: { nome: 'Saraiva', site: 'editorasaraiva.com' }
  },
  {
    isbn: '129',
    titulo: 'Python para Iniciantes',
    sinopse: 'Aprenda Python do zero',
    pagina: '210',
    data_lancamento: '02/02/2022',
    autor: [{ nome: 'Lucas Rocha', email: 'lucas@email.com' }],
    categoria: [{ nome: 'Programação' }],
    editora: { nome: 'Alta Books', site: 'altabooks.com.br' }
  },
  {
    isbn: '130',
    titulo: 'Machine Learning Essencial',
    sinopse: 'Conceitos fundamentais de ML',
    pagina: '275',
    data_lancamento: '18/06/2023',
    autor: [{ nome: 'Patrícia Gomes', email: 'patricia@email.com' }],
    categoria: [{ nome: 'Inteligência Artificial' }],
    editora: { nome: 'Novatec', site: 'novatec.com.br' }
  },
  {
    isbn: '131',
    titulo: 'Arquitetura de Software',
    sinopse: 'Boas práticas e padrões',
    pagina: '260',
    data_lancamento: '25/08/2021',
    autor: [{ nome: 'Eduardo Alves', email: 'eduardo@email.com' }],
    categoria: [{ nome: 'Engenharia de Software' }],
    editora: { nome: 'Casa do Código', site: 'casadocodigo.com.br' }
  },
  {
    isbn: '132',
    titulo: 'Cloud Computing',
    sinopse: 'Serviços em nuvem explicados',
    pagina: '240',
    data_lancamento: '14/04/2023',
    autor: [{ nome: 'Renata Freitas', email: 'renata@email.com' }],
    categoria: [{ nome: 'Infraestrutura' }],
    editora: { nome: 'Alta Books', site: 'altabooks.com.br' }
  },
  {
    isbn: '133',
    titulo: 'Segurança da Informação',
    sinopse: 'Protegendo dados e sistemas',
    pagina: '230',
    data_lancamento: '30/10/2022',
    autor: [{ nome: 'Bruno Martins', email: 'bruno@email.com' }],
    categoria: [{ nome: 'Segurança' }],
    editora: { nome: 'Novatec', site: 'novatec.com.br' }
  },
  {
    isbn: '134',
    titulo: 'DevOps na Prática',
    sinopse: 'Integração contínua e entrega',
    pagina: '280',
    data_lancamento: '09/05/2023',
    autor: [{ nome: 'Thiago Ribeiro', email: 'thiago@email.com' }],
    categoria: [{ nome: 'DevOps' }],
    editora: { nome: 'Casa do Código', site: 'casadocodigo.com.br' }
  },
  {
    isbn: '135',
    titulo: 'React Avançado',
    sinopse: 'Construindo aplicações modernas',
    pagina: '300',
    data_lancamento: '01/12/2024',
    autor: [{ nome: 'Camila Torres', email: 'camila@email.com' }],
    categoria: [{ nome: 'Front-end' }],
    editora: { nome: 'Saraiva', site: 'editorasaraiva.com' }
  },
  {
    isbn: '136',
    titulo: 'Node.js Completo',
    sinopse: 'Backend com JavaScript',
    pagina: '270',
    data_lancamento: '17/03/2023',
    autor: [{ nome: 'Diego Fernandes', email: 'diego@email.com' }],
    categoria: [{ nome: 'Back-end' }],
    editora: { nome: 'Rocketseat', site: 'rocketseat.com.br' }
  },
  {
    isbn: '137',
    titulo: 'UX Design Essencial',
    sinopse: 'Experiência do usuário',
    pagina: '190',
    data_lancamento: '22/07/2021',
    autor: [{ nome: 'Larissa Melo', email: 'larissa@email.com' }],
    categoria: [{ nome: 'Design' }],
    editora: { nome: 'Alta Books', site: 'altabooks.com.br' }
  },
  {
    isbn: '138',
    titulo: 'Big Data Analytics',
    sinopse: 'Análise de grandes volumes de dados',
    pagina: '320',
    data_lancamento: '15/09/2022',
    autor: [{ nome: 'Fernando Costa', email: 'fernando@email.com' }],
    categoria: [{ nome: 'Dados' }],
    editora: { nome: 'Novatec', site: 'novatec.com.br' }
  },
  {
    isbn: '139',
    titulo: 'Kotlin para Android',
    sinopse: 'Desenvolvimento mobile moderno',
    pagina: '210',
    data_lancamento: '28/01/2023',
    autor: [{ nome: 'Aline Duarte', email: 'aline@email.com' }],
    categoria: [{ nome: 'Mobile' }],
    editora: { nome: 'Casa do Código', site: 'casadocodigo.com.br' }
  },
  {
    isbn: '140',
    titulo: 'Swift iOS Development',
    sinopse: 'Apps para iPhone e iPad',
    pagina: '260',
    data_lancamento: '19/06/2022',
    autor: [{ nome: 'Ricardo Nunes', email: 'ricardo@email.com' }],
    categoria: [{ nome: 'Mobile' }],
    editora: { nome: 'Alta Books', site: 'altabooks.com.br' }
  },
  {
    isbn: '141',
    titulo: 'Algoritmos e Lógica',
    sinopse: 'Fundamentos da programação',
    pagina: '200',
    data_lancamento: '03/03/2020',
    autor: [{ nome: 'José Pereira', email: 'jose@email.com' }],
    categoria: [{ nome: 'Programação' }],
    editora: { nome: 'Saraiva', site: 'editorasaraiva.com' }
  },
  {
    isbn: '142',
    titulo: 'Git e GitHub',
    sinopse: 'Controle de versão na prática',
    pagina: '150',
    data_lancamento: '10/10/2021',
    autor: [{ nome: 'André Santos', email: 'andre@email.com' }],
    categoria: [{ nome: 'Ferramentas' }],
    editora: { nome: 'Casa do Código', site: 'casadocodigo.com.br' }
  },
  {
    isbn: '143',
    titulo: 'Testes de Software',
    sinopse: 'Garantia de qualidade',
    pagina: '230',
    data_lancamento: '27/08/2022',
    autor: [{ nome: 'Paula Teixeira', email: 'paula@email.com' }],
    categoria: [{ nome: 'Qualidade' }],
    editora: { nome: 'Novatec', site: 'novatec.com.br' }
  }
];
};

