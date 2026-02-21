import React from "react";
import './variables.css';

const Home = () => {
  const styles = {
    body: {
      margin: 0,
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "var(--color-light2)",
      color: "var(--color-dark1)",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 40px",
      background: "linear-gradient(90deg, var(--color-darkblue), var(--color-dark9))",
      color: "var(--color-white)",
    },
    navLink: {
      color: "var(--color-white)",
      textDecoration: "none",
      marginLeft: "20px",
      fontWeight: 500,
    },
    hero: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      padding: "80px 20px",
      backgroundColor: "var(--color-white)",
    },
    heroTitle: {
      fontSize: "2.5rem",
      marginBottom: "20px",
      color: "var(--color-darkblue)",
    },
    heroText: {
      fontSize: "1.1rem",
      color: "var(--color-dark2)",
      maxWidth: "600px",
    },
    heroButton: {
      marginTop: "30px",
      padding: "12px 30px",
      fontSize: "1rem",
      border: "none",
      borderRadius: "8px",
      backgroundColor: "var(--color-accent1)",
      color: "var(--color-white)",
      cursor: "pointer",
    },
    cardsContainer: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "30px",
      padding: "60px 20px",
    },
    card: {
      backgroundColor: "var(--color-white)",
      borderRadius: "15px",
      boxShadow: "0 4px 15px var(--color-transp)",
      padding: "30px",
      maxWidth: "300px",
      textAlign: "center",
      transition: "transform 0.3s, box-shadow 0.3s",
    },
    cardHover: {
      transform: "translateY(-10px)",
      boxShadow: "0 8px 25px var(--color-transp)",
    },
    cardTitle: {
      color: "var(--color-accent2)",
      marginBottom: "15px",
    },
    cardText: {
      color: "var(--color-dark3)",
      fontSize: "0.95rem",
      lineHeight: 1.4,
    },
    footer: {
      backgroundColor: "var(--color-darkblue)",
      color: "var(--color-white)",
      textAlign: "center",
      padding: "20px 0",
      marginTop: "50px",
    },
  };

  const cards = [
    { title: "Serviço 1", text: "Descrição curta do serviço 1" },
    { title: "Serviço 2", text: "Descrição curta do serviço 2" },
    { title: "Serviço 3", text: "Descrição curta do serviço 3" },
  ];

  return (
    <div style={styles.body}>
      <header style={styles.header}>
        <h1>Minha Página</h1>
        <nav>
          <a style={styles.navLink} href="/home">Home</a>
          <a style={styles.navLink} href="/users">Novo Cadastro</a>
          <a style={styles.navLink} href="/login">Login</a>
        </nav>
        
      </header>

      <section style={styles.hero}>
        <h2 style={styles.heroTitle}>Bem-vindo a ACADEMILLÓN</h2>
        <p style={styles.heroText}>
          Uma página moderna com estilo limpo e interativo. 
        </p>
        <button style={styles.heroButton}>Saiba Mais</button>
      </section>

      <section style={styles.cardsContainer}>
        {cards.map((card, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.cardHover)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, {
              transform: "translateY(0)",
              boxShadow: "0 4px 15px var(--color-transp)",
            })}
          >
            <h3 style={styles.cardTitle}>{card.title}</h3>
            <p style={styles.cardText}>{card.text}</p>
          </div>
        ))}
      </section>

      <footer style={styles.footer}>
        <p>© 2026 Minha Página. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default Home;
