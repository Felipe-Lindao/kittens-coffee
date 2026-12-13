
import Busca from "./Busca";
import Produto from "./Produto";

const Cardapio = (props) => {

    const produtosFiltrados = props.produtos.filter((produto) => {

        return produto.nome.toLowerCase().includes(
            props.busca.toLowerCase()
        );

    });

    return (
        <div className="cardapio">

            <h1>Nosso Cardápio</h1>

            <Busca
                busca={props.busca}
                setBusca={props.setBusca}
            />

            <div className="produtos">

                {produtosFiltrados.map((produto) => (

                    <Produto
                        key={produto.id}
                        nome={produto.nome}
                        descricao={produto.descricao}
                        preco={produto.preco}
                        imagem={produto.imagem}
                    />

                ))}

                {produtosFiltrados.length === 0 ? (
                    <p>Nenhum produto encontrado.</p>
                ) : null}

            </div>

        </div>
    );

}

export default Cardapio;