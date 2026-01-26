package br.com.aprendendo.aprendendo.repositories;

import org.springframework.data.repository.CrudRepository;

import br.com.aprendendo.aprendendo.model.ProdutoModel;

public interface ProdutoRepository extends CrudRepository<ProdutoModel, Integer> {

}
