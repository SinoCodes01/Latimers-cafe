import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] bg-cover bg-center flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(/src/assets/images/HeroImage.png)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">
          Latimers Cafe
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Fresh seafood dining with breathtaking harbor views. 
          Experience coastal cuisine at its finest.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/menu')}
            className="border-2 border-white text-white hover:text-black font-semibold py-3 px-8 rounded-lg text-lg transition duration-300"
          >
            View Menu
          </button>
          <button
            onClick={() => navigate('/contact')}
            className="border-2 border-white text-white hover:text-black font-semibold py-3 px-8 rounded-lg text-lg transition duration-300"
          >
            Make Reservation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
