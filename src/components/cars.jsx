import React, { useState } from "react";

const cars = [
  {
    id: "dream",
    model: { code: "dream", name: "Dream Car" },
    image: "https://i.ibb.co/v4TJT978/blue-car.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#4776ba",
    finish: "sjajna",
    price: { fromEUR: 7899, toEUR: 43799 }
  },
  {
    id: "nido",
    model: { code: "nido", name: "Nidorino" },
    image: "https://i.ibb.co/tPJPSQK6/renault1.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "dizel",
    colorHex: "#9aa0a6",
    finish: "sjajna",
    price: { fromEUR: 40639, toEUR: 58927 }
  },
  {
    id: "bulba",
    model: { code: "bulba", name: "Bulbasaur" },
    image: "https://i.ibb.co/hFqJfRNr/renault2.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "hibrid",
    colorHex: "#b3b3b3",
    finish: "mat",
    price: { fromEUR: 27629, toEUR: 40062 }
  },
  {
    id: "mar",
    model: { code: "mar", name: "Mareep" },
    image: "https://i.ibb.co/gLwnYZqs/renault3.png",
    engines: ["benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#c0392b",
    finish: "sjajna",
    price: { fromEUR: 3679, toEUR: 5335 }
  },
  {
    id: "char",
    model: { code: "char", name: "Charizard" },
    image: "https://i.ibb.co/vvKK2s4K/renault4.png",
    engines: ["dizel", "benzin", "hibrid"],
    defaultEngine: "benzin",
    colorHex: "#2c3e50",
    finish: "mat",
    price: { fromEUR: 22199, toEUR: 32189 }
  }
];

const Cars = () => {
  const [selectedCarIndex, setSelectedCarIndex] = useState(0);
  const selectedCar = cars[selectedCarIndex];

  return (
    <section className="cars">
      <form method="post" onSubmit={(e)=>e.preventDefault()}>
        <div className="dream-car">
          <img src={selectedCar.image} alt={selectedCar.model.name} />
          <div className="description">
            <h4>Izračunaj cenu svog {selectedCar.model.name}</h4>
            <p>Počevši od {selectedCar.price.fromEUR}€</p>
          </div>
        </div>

        <div className="calculator">
          <div>
            <label htmlFor="model">Model automobila</label>
            <select
              id="model"
              name="model"
              value={selectedCar.model.code}
              onChange={(e) => {
                const idx = cars.findIndex(c => c.model.code === e.target.value);
                if (idx !== -1) setSelectedCarIndex(idx);
              }}
            >
              {cars.map(car => (
                <option key={car.id} value={car.model.code}>
                  {car.model.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="engine">Tip motora</label>
            <select id="engine" name="engine" defaultValue={selectedCar.defaultEngine}>
              {selectedCar.engines.map(engine => (
                <option key={engine} value={engine}>
                  {engine.charAt(0).toUpperCase() + engine.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="car-color">Boja automobila</label>
            <input type="color" id="car-color" name="color" defaultValue={selectedCar.colorHex} />
          </div>

          <div className="car-color">
            <label>Tip boje automobila</label>

            <label htmlFor="finish-glossy">Sjajna boja</label>
            <input id="finish-glossy" type="radio" name="shiny" value="sjajna"
                   defaultChecked={selectedCar.finish === "sjajna"} />

            <label htmlFor="finish-matte">Mat boja</label>
            <input id="finish-matte" type="radio" name="shiny" value="mat"
                   defaultChecked={selectedCar.finish === "mat"} />
          </div>

          <div>
            <label htmlFor="price">Opseg cene</label>
            <span>{selectedCar.price.fromEUR}€ </span>
            <input type="range" name="price" id="price"
                   min={selectedCar.price.fromEUR} max={selectedCar.price.toEUR}
                   defaultValue={selectedCar.price.fromEUR} />
            <span> {selectedCar.price.toEUR}€</span>
          </div>

          <div>
            <label htmlFor="contact">Kontakt mejl</label>
            <input type="email" name="contact" id="contact" required />
          </div>

          <div>
            <input type="submit" value="Pošalji upit" />
          </div>

          <div>
            <input type="reset" value="Resetuj formu" />
          </div>
        </div>
      </form>

      <div className="offers">
        {cars.map((car, index) => (
          <div
            key={car.id}
            style={{
              backgroundColor: index === selectedCarIndex ? '#b96d34' : '#e8eaf6'
            }}
          >
            <img src={car.image} alt={car.model.name} />
            <p style={{ color: index === selectedCarIndex ? 'white' : '#0d305b' }}>
              Već od {car.price.fromEUR}€
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cars;