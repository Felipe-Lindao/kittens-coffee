const Cabecalho = ({ logo, nome, setPagina }) => {
    return (
        <header>
            <div className="cima">
                <img src={logo} alt={nome} className="logo" />
            </div>

            <div className="baixo">

                <div className="ini" onClick={() => setPagina("inicio")}>
                    <p>Início</p>
                </div>

                <div className="car" onClick={() => setPagina("cardapio")}>
                    <p>Cardápio</p>
                </div>

                <div className="gat" onClick={() => setPagina("gatinhos")}>
                    <p>Gatinhos</p>
                </div>

            </div>
        </header>
    );
}

export default Cabecalho;