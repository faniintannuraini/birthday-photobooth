const HeroContent = () => {
  return (
    <div>

      <span className="text-pink-400 font-medium">
        🎂 Birthday Photobooth
      </span>

      <h1 className="text-5xl font-bold text-gray-800 mt-4 leading-tight">
        Halo,
        <br />
        Selamat Datang 👋
      </h1>

      <p className="text-gray-500 mt-6 leading-8 text-lg">
        Terima kasih sudah hadir di hari spesialku.
        Aku sudah menyiapkan sebuah photobooth kecil
        agar kita bisa mengabadikan momen bersama.
      </p>

      <button className="mt-10 px-8 py-4 rounded-full bg-pink-300 hover:bg-pink-400 transition text-white font-semibold shadow-lg">
        ✨ Abadikan Momen
      </button>

    </div>
  );
};

export default HeroContent;