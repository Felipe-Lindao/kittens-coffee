
import Gato from "./Gato";

const Gatinhos = () => {

    const gatos = [
        {
            id: 1,
            imagem: "gato1.png",
            alt: "Imagem do gato Romeu",
            nome: "Romeu",
            descricao: "Gato-propaganda do café, sempre encanta os clientes"
        },
        {
            id: 2,
            imagem: "gato2.png",
            alt: "Imagem da gata Luna",
            nome: "Luna",
            descricao: "Muito carinhosa, quando está acordada, rs"
        },
        {
            id: 3,
            imagem: "gato3.png",
            alt: "Imagem do gato Fred Fedo",
            nome: "Fred Fedo",
            descricao: "Gato muito gordo, come por cinco e só sabe dormir"
        },
        {
            id: 4,
            imagem: "gato4.jpg",
            alt: "Imagem do gato Floco",
            nome: "Floco",
            descricao: "Tão bobinho tadinho, todo tongo"
        },
        {
            id: 5,
            imagem: "gato5.png",
            alt: "Imagem da gata Ronrom",
            nome: "Ronrom",
            descricao: "Manhosa que pega comida dos clientes"
        },
        {
            id: 6,
            imagem: "gato6.png",
            alt: "Imagem do gato Bartolomeu",
            nome: "Bartolomeu",
            descricao: "Muito amigável e fotogênico"
        }
    ];

    return (
        <div className="gatinhos">

            <div className="gatinhosCima">
                <h1>Nossos Gatinhos</h1>
                <h2>Conheça os moradores que fazem a alegria dos clientes!</h2>
            </div>

            <div className="gatinhosBaixo">

                {gatos.map((gato) => (
                    <Gato
                        key={gato.id}
                        imagem={gato.imagem}
                        alt={gato.alt}
                        nome={gato.nome}
                        descricao={gato.descricao}
                    />
                ))}

            </div>
        </div>
    );
};

export default Gatinhos;