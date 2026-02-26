import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  lista_compras: any [] = [
    {nome: "fígado", preco: 26.0, marca: "friboi", promocao: true },
    {nome: "Chocolate Branco", preco: 2.50, marca: "Laka", promocao: false },
    {nome: "Refrigerante", preco: 7.50, marca: "Tampico", promocao: false },
    {nome: "Doritos", preco: 10.70, marca: "Elma Chips", promocao: false },
  ];

}
