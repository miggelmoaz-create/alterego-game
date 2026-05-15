"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState("home");
  const [selectedPersonality, setSelectedPersonality] = useState(null);
  const [passwords, setPasswords] = useState({});
  const [solvedPistas, setSolvedPistas] = useState([]);
  const [wrongShake, setWrongShake] = useState(null);
  const [stars, setStars] = useState(null);

  const [lockEnd, setLockEnd] = useState(null);
  const COOLDOWN_TIME = 5400000; // 1h 30min

  useEffect(() => {
    const saved = localStorage.getItem("lockEnd");
    if (saved) setLockEnd(Number(saved));
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("solvedPistas");
    if (saved) setSolvedPistas(JSON.parse(saved));
  }, []);

  const isLocked = () => {
    if (!lockEnd) return false;
    if (Date.now() > lockEnd) {
      localStorage.removeItem("lockEnd");
      return false;
    }
    return true;
  };

  const timeLeft = () =>
    lockEnd ? Math.max(0, Math.ceil((lockEnd - Date.now()) / 1000)) : 0;

  const playSuccess = () => {
    const audio = new Audio("/success.mp3");
    audio.volume = 0.6;
    audio.play();
  };

  const navTo = (sec) => {
    setSection(sec);
    setMenuOpen(false);
    setSelectedPersonality(null);
  };

  const spawnStars = (id) => {
    setStars(id);
    setTimeout(() => setStars(null), 1200);
  };

  const handleUnlock = (pista) => {
    if (isLocked()) return;

    const input = (passwords[pista.numero] || "")
      .trim()
      .toLowerCase();

    if (input === pista.password.toLowerCase()) {
      setSolvedPistas((prev) => {
        const updated = prev.includes(pista.numero)
          ? prev
          : [...prev, pista.numero];

        localStorage.setItem("solvedPistas", JSON.stringify(updated));
        return updated;
      });

      const end = Date.now() + COOLDOWN_TIME;
      setLockEnd(end);
      localStorage.setItem("lockEnd", end);

      playSuccess();
      spawnStars(pista.numero);
    } else {
      setWrongShake(pista.numero);
      setTimeout(() => setWrongShake(null), 500);
    }
  };

  const personalities = [
    {
      nombre: "Miguel",
      imagen: "https://i.imgur.com/vRy2z6b.jpeg",
      descripcion:
        "Miguel es ese niño que ha crecido con una forma de ver las cosas diferentes, y que siempre va a buscar una felicidad interior, va a procurar que nunca te sientas mal con su propio yo, el objetivo principal de miguel es que haya una conexion genuina entre ambos añadiendole tambien que es la personalidad que mas siente. Contraseña 9: starsita ",
    },
    {
      nombre: "Maicol",
      imagen: "https://i.imgur.com/6tv2nni.jpeg",
      descripcion:
        "maicol es la personalidad mas seria la que mas tiene complejos, pero la mas ingeniosa es la personalidad que se encarga de pensar en planes en cosas para compartir y es la personalidad que mas piensa dentro de estas 3. contraseña 7: minnie ",
    },
    {
      nombre: "Miki",
      imagen: "https://i.imgur.com/ulzOxto.jpeg",
      descripcion:
        "esta personalidad es totalmente para ti, se encarga de hacerte reir de hacerte maldades y tambien se encarga de escucharte siempre va a ser servicial y pendiente a ti. Contraseña 13: zr ",
    },
  ];

  const pistas = [
    { numero: 1, password: "free", mensaje: "✨ regalo ya obtenido" },
    { numero: 2, password: "m", mensaje: "✨ es un lugar donde hace mucho calor pero es de mucha limpieza" },
    { numero: 3, password: "cuerpo", mensaje: "✨ busca en el lugar donde fue tanta mi desesperacion como mi emocion" },
    { numero: 4, password: "lataffa", mensaje: "✨ busca en donde tu olor se convirtio en mi acompañante toda la noche" },
    { numero: 5, password: "love", mensaje: "✨ camaras por todos los angulos" },
    { numero: 6, password: "flor", mensaje: "✨ busca en todas las gabetas" },
    { numero: 7, password: "minnie", mensaje: "✨ para todo miki hay una minie, reclamar donde maikol" },
    { numero: 8, password: "make up", mensaje: "✨ quizas en un equipo de sonido junto a un equipo de futbol la encuentres" },
    { numero: 9, password: "starsita", mensaje: "✨ busca en el lugar donde una tarde se convirtio en una eternidad" },
    { numero: 10, password: "free", mensaje: "✨ regalo ya obtenido" },
    { numero: 11, password: "mano", mensaje: "✨ cofre de las verdades buscalo ahi" },
    { numero: 12, password: "compromiso", mensaje: "✨ dile a miki que te cuente un chiste" },
    { numero: 13, password: "zr", mensaje: "✨ si yo te las compro yo te las quito busca en algun lugar de mi clostet" },
    { numero: 14, password: "olor", mensaje: "✨ busca en tu bolso" },
    { numero: 15, password: "carnet", mensaje: "✨ necesitas identificarte, busca en la entrada de la casa" },
    { numero: 16, password: "pie", mensaje: "✨ maya o red de pescar?" },
    { numero: 17, password: "myr", mensaje: "✨ de miki y de ro no tocar" },
    { numero: 18, password: "escape", mensaje: "💖 busca en el lugar de nuestras charlas a escapadas" },
  ];

  return (
    <div className="min-h-screen text-white relative overflow-hidden">

      {/* 🌌 FONDO GALAXIA */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-[#061b14] to-black z-0" />
      
      {/* ✨ PARTICULAS */}
      <div className="fixed inset-0 z-0">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-pink-400 rounded-full opacity-60"
            animate={{
              y: [0, -800],
              x: [0, Math.random() * 200 - 100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
            }}
          />
        ))}
      </div>

      {/* HEADER */}
      <div className="relative z-10 flex justify-between px-8 py-6 items-center">
        <h1
          onClick={() => navTo("home")}
          className="text-4xl font-black text-pink-400 drop-shadow-[0_0_20px_#ff4fd8]"
        >
          ALTEREGO
        </h1>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-4xl text-green-300 drop-shadow-[0_0_15px_#00ff88]"
        >
          ✦
        </button>
      </div>

      {/* 🧿 MENU HOLOGRÁFICO */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, rotateX: 40, y: -20 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-6 top-20 bg-[#0c2b22]/70 backdrop-blur-xl border border-green-400 p-6 rounded-3xl z-50 shadow-[0_0_30px_#00ff88]"
          >
            <button onClick={() => navTo("home")} className="block py-2">🏠 Inicio</button>
            <button onClick={() => navTo("personalidades")} className="block py-2">✨ Personalidades</button>
            <button onClick={() => navTo("pistas")} className="block py-2">💥 Pistas</button>
            <button onClick={() => navTo("carta")} className="block py-2">💌 Carta</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HOME */}
      {section === "home" && (
        <div className="relative z-10 h-[70vh] flex flex-col justify-center items-center">
          <h1 className="text-7xl font-black text-pink-400 drop-shadow-[0_0_30px_#ff4fd8]">
            ALTEREGO
          </h1>
        </div>
      )}

      {/* PERSONALIDADES */}
      {section === "personalidades" && (
        <div className="relative z-10 p-10">
          <h2 className="text-5xl text-green-300 text-center mb-10 drop-shadow-[0_0_15px_#00ff88]">
            ✨ Personalidades
          </h2>

          {!selectedPersonality ? (
            personalities.map((p) => (
              <div
                key={p.nombre}
                onClick={() => setSelectedPersonality(p)}
                className="bg-[#0c2b22]/70 backdrop-blur-xl p-6 rounded-3xl mb-4 flex gap-4 items-center cursor-pointer hover:scale-105 transition border border-pink-400"
              >
                <img src={p.imagen} className="w-20 h-20 rounded-full border-2 border-pink-400" />
                <h3 className="text-pink-300 text-2xl font-bold">{p.nombre}</h3>
              </div>
            ))
          ) : (
            <div className="bg-[#0c2b22]/70 p-10 rounded-3xl text-center border border-green-400">
              <button
                onClick={() => setSelectedPersonality(null)}
                className="bg-pink-400 text-black px-4 py-2 rounded-xl mb-5"
              >
                Volver
              </button>

              <img src={selectedPersonality.imagen} className="w-64 h-64 mx-auto rounded-3xl mb-6 border-2 border-pink-400" />

              <p className="text-pink-100">{selectedPersonality.descripcion}</p>
            </div>
          )}
        </div>
      )}

      {/* PISTAS */}
      {section === "pistas" && (
        <div className="relative z-10 p-10 grid md:grid-cols-2 gap-6">

          {isLocked() && (
            <div className="col-span-2 text-center text-yellow-300">
              ⏳ Cooldown activo: {timeLeft()}s
            </div>
          )}

          {pistas.map((p) => {
            const solved = solvedPistas.includes(p.numero);
            const shake = wrongShake === p.numero;

            return (
              <motion.div key={p.numero} animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}} className="bg-[#0c2b22]/70 p-6 rounded-3xl border border-green-400">
                <h3 className="text-pink-300">Pista {p.numero}</h3>

                {solved ? (
                  <p className="text-green-300">{p.mensaje}</p>
                ) : (
                  <>
                    <input
                      className="w-full p-3 rounded-xl text-black"
                      value={passwords[p.numero] || ""}
                      onChange={(e) =>
                        setPasswords({ ...passwords, [p.numero]: e.target.value })
                      }
                    />

                    <button
                      onClick={() => handleUnlock(p)}
                      className="mt-3 bg-pink-400 text-black px-4 py-2 rounded-xl"
                    >
                      Desbloquear
                    </button>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* CARTA */}
      {section === "carta" && (
  <div className="relative z-10 h-[70vh] flex justify-center items-center flex-col text-center">
    
    <h2 className="text-5xl text-pink-400">
      💌 Carta Dedicatoria
    </h2>

    <p className="text-pink-100 max-w-2xl mt-6">
      COOMING SOON
    </p>
   </div>
      )}
    </div>
  );
}