import React from 'react';

const styles = {
  container: {
    backgroundColor: '#ffffff',
    color: '#333333',
    fontFamily: "'Montserrat', sans-serif",
    margin: 0,
    padding: 0,
    minHeight: '100vh'
  },
  header: {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '30px 5%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '5px solid #0056b3',
  },
  logo: {
    fontSize: '28px',
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  nav: {
    display: 'flex',
    gap: '25px',
  },
  navLink: {
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    cursor: 'pointer'
  },
  hero: {
    backgroundColor: '#0056b3',
    color: '#ffffff',
    padding: '70px 20px',
    textAlign: 'center',
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '15px',
    textTransform: 'uppercase'
  },
  socialSection: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    padding: '35px 0',
    backgroundColor: '#f4f4f4'
  },
  socialBtn: {
    padding: '12px 25px',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer',
    color: '#fff',
    textTransform: 'uppercase'
  },
  section: {
    padding: '50px 10%',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '25px'
  },
  card: {
    padding: '25px',
    border: '1px solid #e0e0e0',
    backgroundColor: '#fff',
    borderRadius: '4px'
  },
  cardTitle: {
    color: '#0056b3',
    fontSize: '22px',
    marginBottom: '10px',
    fontWeight: 'bold'
  },
  footer: {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '45px 20px',
    textAlign: 'center'
  }
};

const App = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.logo}>
          PIÑERO<span style={{color: '#0056b3'}}>GAMER</span>
        </div>
        <nav style={styles.nav}>
          <span style={styles.navLink}>Inicio</span>
          <span style={styles.navLink}>Consolas</span>
          <span style={styles.navLink}>Accesorios</span>
          <span style={styles.navLink}>Soporte</span>
        </nav>
      </header>

      <section style={styles.hero}>
        <h2 style={styles.title}>EL CORAZÓN DEL GAMING EN UN SOLO LUGAR</h2>
        <p style={{fontSize: '17px', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6'}}>
         Analizamos a fondo la potencia de PS5, Xbox Series X y Nintendo Switch. No solo jugamos, diseccionamos cada detalle técnico para que tu experiencia sea de élite. Información real por gamers, para gamers."
        </p>
      </section>

      <div style={styles.socialSection}>
        <button style={{...styles.socialBtn, backgroundColor: '#1877F2'}}>FACEBOOK</button>
        <button style={{...styles.socialBtn, backgroundColor: '#E1306C'}}>INSTAGRAM</button>
        <button style={{...styles.socialBtn, backgroundColor: '#000000'}}>TIKTOK</button>
        <button style={{...styles.socialBtn, backgroundColor: '#25D366'}}>WHATSAPP</button>
      </div>

      <div style={styles.section}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Clair Obscur Expedition 33, ¿de qué va el mejor juego del año de los Game Awards en 2025?</h3>
          <p style={{fontSize: '16px'}}>El videojuego francés Clair Obscur Expedition 33 arrasó en los Game Awards 2025 al llevarse varios premios, incluido el de Mejor juego del Año 2025 (GOTY).
            se explora un mundo de fantasía inspirado en la Belle Époque del país galo.
El gran detalle es que en esta aventura, uno será parte de una misión prácticamente suicida, la expedición 33, que será enviada para enfrentarse a poderosos enemigos con al meta de tratar de detener el ciclo de muerte de Peintresse, un temible ser que hace que la población de Lumiere desaparezca.
          </p>
          <img 
    src="/Expedition33.webp" 
    alt="Expedition 33" 
    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px', marginBottom: '15px' }} 
  />
        </div>

        <div style={styles.card}>
  <h3 style={styles.cardTitle}>PlayStation Plus Enero</h3>
  <img 
    src="/Plus Enero.webp" 
    alt="Juego Plus Enero" 
    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px', marginBottom: '15px' }} 
  />
  <ul style={{ fontSize: '16px', color: '#333', lineHeight: '1.5', paddingLeft: '20px' }}>
    <li style={{ marginBottom: '10px' }}>
      <strong>Need for Speed Unbound:</strong> Quema llanta por las calles de Lakeshore con el estilo artístico más único de la saga. ¡Demuestra que eres el mejor al volante!
    </li>
    <li style={{ marginBottom: '10px' }}>
      <strong>Disney Epic Mickey: Rebrushed:</strong> Acompaña a Mickey en este increíble remake. Usa tu pincel mágico para pintar o borrar el Páramo en una aventura épica.
    </li>
    <li style={{ marginBottom: '10px' }}>
      <strong>Core Keeper:</strong> Un sandbox de supervivencia subterránea que te atrapará. Explora, construye y lucha contra monstruos gigantes solo o con amigos.
    </li>
  </ul>
</div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>PlayStation 5: Características</h3>
          <img 
            src="/PS5.webp" 
            alt="Consola PS5" 
            style={{width: '100%', height: '180px', objectFit: 'contain', backgroundColor: '#f8f8f8', borderRadius: '4px', marginBottom: '15px'}} 
          />
          <p style={{fontSize: '15px', lineHeight: '1.4'}}>
            <strong>Rendimiento:</strong> Gráficos 4K/120Hz con 10.28 Teraflops.<br/>
            <strong>Almacenamiento:</strong> SSD de 825GB de alta velocidad.<br/>
            <strong>Control:</strong> DualSense con retroalimentación háptica.<br/>
            <strong>Diseño:</strong> Elegante con conectividad HDMI 2.1 y Wi-Fi 6.
          </p>
        </div>
      </div>

      <footer style={styles.footer}>
        <p style={{fontSize: '18px', fontWeight: 'bold', marginBottom: '10px'}}>CONTACTO</p>
        <p style={{fontSize: '15px', opacity: 0.8}}>Av. Malecón y Villamil local 34-35, Guayaquil</p>
        <div style={{marginTop: '30px', borderTop: '1px solid #333', paddingTop: '20px'}}>
          <p style={{fontSize: '12px', opacity: 0.6}}>AUTORES: MARIA CARPIO, MIGUEL BERMEO, YERLY ALAVARDO</p>
          <p style={{fontSize: '12px', opacity: 0.6}}>2026 [Capa 8 Studio]. El contenido, imágenes y diseño de este sitio web están protegidos por derechos de autor. Queda prohibida su reproducción total o parcial sin autorización previa.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;