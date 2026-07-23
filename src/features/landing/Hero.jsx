import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 items-center">

        <HeroContent />

        <HeroImage />

      </div>
    </section>
  );
};

export default Hero;