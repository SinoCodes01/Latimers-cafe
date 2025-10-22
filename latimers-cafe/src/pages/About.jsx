import { teamMembers } from '../data/teamMembers';

const About = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-seafood-dark text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Our Story</h1>
          <p className="text-xl text-gray-300">
            Tradition, quality, and passion for seafood since 1985
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                Welcome to Latimers Cafe
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Founded in 1985 by the Latimer family, our cafe began as a small harbor-side shack 
                  serving fresh catch to local fishermen. Today, we've grown into a beloved seafood 
                  destination while maintaining our commitment to quality and community.
                </p>
                <p>
                  Our philosophy is simple: serve the freshest seafood, sourced sustainably from 
                  local waters, prepared with respect for tradition and a touch of innovation.
                </p>
                <p>
                  Every dish tells a story of the sea, and every meal is an opportunity to create 
                  lasting memories with family and friends.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/src/assets/images/about/restaurant.jpg" 
                alt="Latimers Cafe interior"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600">
              The passionate individuals behind your dining experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-seafood-medium font-medium mb-3">
                    {member.position}
                  </p>
                  <p className="text-gray-600 mb-4">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((specialty) => (
                      <span 
                        key={specialty}
                        className="px-3 py-1 bg-seafood-light text-seafood-dark rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Our Values
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-seafood-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We partner with local fishermen who practice responsible harvesting 
                to protect our oceans for future generations.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-seafood-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⭐</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality</h3>
              <p className="text-gray-600">
                Every ingredient is carefully selected and every dish is prepared 
                with attention to detail and culinary excellence.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-20 h-20 bg-seafood-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-gray-600">
                We're proud to be part of the local community and support 
                local businesses, artists, and organizations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;