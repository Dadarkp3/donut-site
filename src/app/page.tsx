/* eslint-disable @next/next/no-img-element */
export default function Home() {
    return (
        <main className="container">
            <div className="logo-badge">
                <div className="logo-text">Dia da Liberação</div>
                <div className="logo-subtext">da Rosquinha</div>
            </div>

            <div className="characters-row">
                {/* Dani Avatar */}
                <div className="character character-left">
                    <img
                        src="/dani.png"
                        alt="Dani"
                        className="character-image"
                    />
                </div>

                {/* Donut */}
                <div className="donut-container">
                    <svg
                        className="donut-image"
                        viewBox="0 0 100 100"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <ellipse
                            cx="50"
                            cy="88"
                            rx="32"
                            ry="6"
                            fill="rgba(0,0,0,0.15)"
                        />
                        <ellipse cx="50" cy="52" rx="38" ry="32" fill="#b8865a" />
                        <ellipse cx="50" cy="48" rx="38" ry="30" fill="#d4a574" />
                        <ellipse cx="50" cy="45" rx="36" ry="27" fill="#e8c088" />
                        <ellipse cx="50" cy="42" rx="34" ry="24" fill="#f0d4a0" />
                        <ellipse cx="50" cy="48" rx="12" ry="10" fill="#006341" />
                        <ellipse cx="50" cy="46" rx="11" ry="8" fill="#004d31" />
                        <ellipse
                            cx="38"
                            cy="38"
                            rx="14"
                            ry="7"
                            fill="rgba(255,255,255,0.35)"
                            transform="rotate(-15 38 38)"
                        />
                        <ellipse
                            cx="62"
                            cy="44"
                            rx="8"
                            ry="4"
                            fill="rgba(255,255,255,0.2)"
                            transform="rotate(10 62 44)"
                        />
                    </svg>
                </div>

                {/* Cacaio Avatar */}
                <div className="character character-right">
                    <img
                        src="/cacaio.png"
                        alt="Cacaio"
                        className="character-image"
                    />
                </div>
            </div>

            <div className="title-section">
                <h1 className="title">Dia que o Daniel liberou a rosquinha</h1>
            </div>

            <p className="footer-text">
                03/12/2025 dia que o Dani finalmente liberou a rosquinha 🍩
            </p>
        </main>
    );
}
