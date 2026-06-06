import React, { useEffect, useState } from "react";

export default function Letter() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const arr = Array.from({ length: 30 }).map(() => ({
      id: Math.random(),
      left: Math.random() * 100,
      size: Math.random() * 20 + 10,
      delay: Math.random() * 5,
      duration: Math.random() * 5 + 4,
    }));

    setHearts(arr);
  }, []);

  return (
    <div style={styles.container}>
      {/* Letter Box */}
      <div style={styles.box}>
       <h2>Happy Birthday ❤️</h2>
        <br /> <p>Dear Keerthan, Happy Birthday. 🎂💙 </p> <br /> <p> Indha naal unakku special-a irukkalam, aana enakku indha naal innum konjam special. Yenna, indha naal dhaan indha ulagathukku oru azhagana manasu vandhadhu.</p> <br /> <p> Namma serndhu edutha photos ellam verum pictures illa. Ovvoru photo-kulla oru sirippu irukku, oru ninaivu irukku, marakka mudiyadha oru moment irukku. </p> <br /> <p> Sila per namma life-la vandhu poiduvanga. Aana sila per vandha apram, avanga irundha memories mattum illa, avanga presence-e life-ah azhaga maathidum. Nee appadi oru person. </p> <br /> <p> Un sirippu santhoshama irukanum. Un kanavugal ellam nijamaaganum. Un manasu epovum amaidhiyoda irukanum. Adhu dhaan indha birthday-la naan unakku manasukulla kekkura wish. </p> <br /> <p> Future-la enna nadandhalum, indha memories-ku oru special idam eppovum irukkum. Adhu maari, unakku en manasula irukkura idamum special dhaan. 💖 </p> <br /> <p> June 7-ku birthday celebrate panra Keerthan-ku, indha chinna surprise. </p> <br /> <p> Happy Birthday, Keerthan. 🎂🩵 </p> <br /> <p> "Some people become memories. Some people become a part of the heart. You became both." ❤️ </p> <br /> <p> by your Pondati 💖 </p>
</div>
      {/* Hearts */}
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            position: "absolute",
            left: `${h.left}%`,
            top: "-50px",
            fontSize: `${h.size}px`,
            animation: `floatUp ${h.duration}s linear infinite`,
            animationDelay: `${h.delay}s`,
          }}
        >
          💖
        </span>
      ))}

      {/* Keyframes inside JSX */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    position: "relative",
    height: "100vh",
    background: "#38BDF8",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    zIndex: 2,
    padding: "25px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.1)",
    color: "Black",
    textAlign: "center",
  },
};