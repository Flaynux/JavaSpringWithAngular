package br.com.aprendendo.aprendendo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.aprendendo.aprendendo.model.ProdutoModel;
import br.com.aprendendo.aprendendo.repositories.ProdutoRepository;

@RestController
@RequestMapping("/cadastro/produtos")
@CrossOrigin(origins = "http://localhost:4200")
public class ProdutoController {

    @Autowired
    private ProdutoRepository pr;

    @PostMapping
    public ProdutoModel novoProdutoModel(@RequestBody ProdutoModel produtoModel) {

        return pr.save(produtoModel);
    }

    @DeleteMapping("/{id}")
    public void excluirProdutos(@PathVariable int id) {
        pr.deleteById(id);
    }

    @GetMapping
    public List<ProdutoModel> mostrarTodosProdutos() {
        return (List<ProdutoModel>) pr.findAll();
    }

}
