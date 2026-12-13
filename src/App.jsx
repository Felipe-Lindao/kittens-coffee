
import "./App.css";

import { useEffect, useState } from "react";

import Cabecalho from "./components/Cabecalho";
import Rodape from "./components/Rodape";
import Gatinhos from "./components/Gatinhos";
import Cardapio from "./components/Cardapio";
import Inicio from "./components/Inicio";

const imagens = "https://raw.githubusercontent.com/Felipe-Lindao/kitten-coffee-dados/main/Imagens";

const Logo = `${imagens}/Logo/Logo2.png`;
const gatoInicio = `${imagens}/Inicio/gatoInicio.png`;

function App() {

    const [pagina, setPagina] = useState("inicio");
    const [produtos, setProdutos] = useState([]);
    const [busca, setBusca] = useState("");

    useEffect(() => {

        fetch("https://felipe-lindao.github.io/kitten-coffee-dados/cardapio.json")
            .then((response) => response.json())
            .then((dados) => {
                setProdutos(dados);
            });

    }, []);

    return (
        <div>

            <Cabecalho
                logo={Logo}
                nome="Logo da Kitten's Coffee"
                pagina={pagina}
                setPagina={setPagina}
            />

            <main>

                {pagina === "inicio" ? (
                    <Inicio
                        fonte={gatoInicio}
                        alt="Foto de um gatinho da cafeteria"
                    />
                ) : null}

                {pagina === "cardapio" ? (
                    <Cardapio
                        produtos={produtos}
                        busca={busca}
                        setBusca={setBusca}
                    />
                ) : null}

                {pagina === "gatinhos" ? (
                    <Gatinhos />
                ) : null}

            </main>

            <Rodape />

        </div>
    );
}

export default App;