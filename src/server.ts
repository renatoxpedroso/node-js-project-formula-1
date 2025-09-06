import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });
server.register(cors, {
  origin: "*",
});

const teams = [
  {
    id: 1,
    name: "Mercedes-AMG Petronas Formula One Team",
    base: "Brackley, Reino Unido",
  },
  { id: 2, name: "Oracle Red Bull Racing", base: "Milton Keynes, Reino Unido" },
  { id: 3, name: "Scuderia Ferrari", base: "Maranello, Itália" },
  { id: 4, name: "McLaren Formula 1 Team", base: "Woking, Reino Unido" },
  {
    id: 5,
    name: "Aston Martin Aramco Formula One Team",
    base: "Silverstone, Reino Unido",
  },
  {
    id: 6,
    name: "BWT Alpine F1 Team",
    base: "Enstone, Reino Unido (chassi) / Viry-Châtillon, França (motor)",
  },
  { id: 7, name: "Williams Racing", base: "Grove, Reino Unido" },
  {
    id: 8,
    name: "Visa Cash App RB Formula One Team",
    base: "Faenza, Itália (chassi) / Bicester, Reino Unido (aerodinâmica)",
  },
  { id: 9, name: "Stake F1 Team Kick Sauber", base: "Hinwil, Suíça" },
  {
    id: 10,
    name: "Haas F1 Team",
    base: "Kannapolis, Estados Unidos (administração) / Banbury, Reino Unido (operação europeia)",
  },
];

const drivers = [
  {
    id: 1,
    name: "Lewis Hamilton",
    team: "Mercedes-AMG Petronas Formula One Team",
  },
  {
    id: 2,
    name: "George Russell",
    team: "Mercedes-AMG Petronas Formula One Team",
  },

  { id: 3, name: "Max Verstappen", team: "Oracle Red Bull Racing" },
  { id: 4, name: "Sergio Pérez", team: "Oracle Red Bull Racing" },

  { id: 5, name: "Charles Leclerc", team: "Scuderia Ferrari" },
  { id: 6, name: "Carlos Sainz", team: "Scuderia Ferrari" },

  { id: 7, name: "Lando Norris", team: "McLaren Formula 1 Team" },
  { id: 8, name: "Oscar Piastri", team: "McLaren Formula 1 Team" },

  {
    id: 9,
    name: "Fernando Alonso",
    team: "Aston Martin Aramco Formula One Team",
  },
  {
    id: 10,
    name: "Lance Stroll",
    team: "Aston Martin Aramco Formula One Team",
  },

  { id: 11, name: "Esteban Ocon", team: "BWT Alpine F1 Team" },
  { id: 12, name: "Pierre Gasly", team: "BWT Alpine F1 Team" },

  { id: 13, name: "Alexander Albon", team: "Williams Racing" },
  { id: 14, name: "Logan Sargeant", team: "Williams Racing" },

  { id: 15, name: "Yuki Tsunoda", team: "Visa Cash App RB Formula One Team" },
  {
    id: 16,
    name: "Daniel Ricciardo",
    team: "Visa Cash App RB Formula One Team",
  },

  { id: 17, name: "Valtteri Bottas", team: "Stake F1 Team Kick Sauber" },
  { id: 18, name: "Zhou Guanyu", team: "Stake F1 Team Kick Sauber" },

  { id: 19, name: "Kevin Magnussen", team: "Haas F1 Team" },
  { id: 20, name: "Nico Hülkenberg", team: "Haas F1 Team" },
];

server.get("/teams", async (request, reply) => {
  reply.type("application/json").code(200).send(teams);
});

server.get("/drivers", async (request, reply) => {
  reply.type("application/json").code(200).send(drivers);
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>("/drivers/:id", async (request, reply) => {
  const id = Number(request.params.id);

  const driver = drivers.find((d) => d.id === id);

  if (driver) {
    reply.type("application/json").code(200).send(driver);
  } else {
    reply
      .type("application/json")
      .code(404)
      .send({ error: "Driver not found" });
  }
});

server.listen({ port: 3000 }, (err, address) => {
  console.log(`Server listening on ${address}`);
});
