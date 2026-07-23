const HeroContent = () => {
  return (
    <div className="space-y-6">
      <span className="inline-block rounded-full bg-pink-100 px-4 py-2 text-sm font-medium text-pink-500">
        🎂 Birthday Photobooth
      </span>

      <h1 className="text-5xl font-bold leading-tight text-gray-800">
        Hello,
        <br />
        Fani 👋
      </h1>

      <p className="max-w-md text-lg leading-8 text-gray-500">
        Terima kasih sudah hadir di hari spesialku.
        Yuk abadikan momen kita bersama melalui photobooth ini.
      </p>

      <button className="rounded-full bg-pink-400 px-8 py-4 font-semibold text-white transition hover:bg-pink-500">
        📸 Abadikan Momen
      </button>
    </div>
  );
};

export default HeroContent;