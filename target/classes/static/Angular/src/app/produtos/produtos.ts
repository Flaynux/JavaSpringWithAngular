import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProdutoService } from '../services/produto.service';
import { ProdutoModel } from './produto-model';

@Component({
  selector: 'app-produtos',
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.scss',
})

export class Produtos implements OnInit {

  produtos: ProdutoModel[] = [];

  nomeProduto: string = '';
  unidadeMedida: string = '';


  constructor(private produtoService: ProdutoService) {

  }

  ngOnInit(): void {
    this.carregarProdutos();

    this.produtos = [
      { id: 1, nomeProduto: 'Arroz', unidadeMedida: 'Kg' },
      { id: 2, nomeProduto: 'Feijao', unidadeMedida: 'Kg' }
    ]
  }

  // Cadastrar produto

  cadastrarProduto(): void {

    if (!this.nomeProduto.trim()) {
      alert('Nome é obrigatório');
      return;
    }

    if (!this.unidadeMedida.trim()) {
      alert('Unidade de Medida é obrigatório');
      return
    }

    const novoProduto: ProdutoModel = {
      nomeProduto: this.nomeProduto,
      unidadeMedida: this.unidadeMedida
    };

    this.produtoService.create(novoProduto).subscribe({
      next: (produtoSalvo) => {
        alert("Produto Salvo");

        this.nomeProduto = '';
        this.unidadeMedida = '';
        this.carregarProdutos();

      },
      error: (error) => {
        console.error('Erro ao cadastrar', error);

      }
    })
  }

  carregarProdutos(): void {
    this.produtoService.getAll().subscribe({
      next: (produtos) => {
        this.produtos = produtos;
      },
      error: (error) => {
        console.error("Erro", error);
      }
    });

  }

  excluirProduto(id: number): void {
    if (confirm("Deseja realmente excluir esse produto?")) {
      this.produtoService.delete(id).subscribe({
        next: () => {
          alert("Produto excluído");
          this.carregarProdutos();
        },
        error: (error) => {
          console.error("Erro ao excluir o produto", error);
          alert('Erro ao excluir o produto');
        }
      })
    }
  }
}



