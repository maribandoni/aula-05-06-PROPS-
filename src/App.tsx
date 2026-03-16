import { AnimalCard } from './component/AnimalCard';
import './styles/theme.css';

function App() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', height: '100vh' }}>
      
      <AnimalCard
        name="Tigre de Bengala"
        species="Panthera tigris tigris"
        isDangerous={true}
      />

      <AnimalCard
        name="Lontra Europeia"
        species="Lutra lutra"
        isDangerous={false}
      />

      <AnimalCard
        name="Arara Azul"
        species="Anodorhynchus hyacinthinus"
        isDangerous={false}
      />

      <AnimalCard
        name="Leão"
        species="Panthera leo"
        isDangerous={true}
      />

      <AnimalCard
        name="Elefante Africano"
        species="Loxodonta africana"
        isDangerous={false}
      />

      <AnimalCard
        name="Panda Gigante"
        species="Ailuropoda melanoleuca"
        isDangerous={false}
      />
   

    </div>
  );
}

export default App;