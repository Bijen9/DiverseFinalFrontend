import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F3F3F3]  ">
      <div className="max-w-7xl mx-auto px-6 pt-[6rem]">
        {/* About Us Header */}
        <div className="text-center mb-16">
          <h1 className="sm:text-4xl font-bold font-body mb-4  text-3xl">About Us</h1>
          <p className="text-black max-w-xl mx-auto ">
            We're a team of outdoor enthusiasts dedicated to creating meaningful experiences with nature and each other.
          </p>
        </div>

        {/* Our Story */}
        <section className="mb-20">
          <h2 className="sm:text-3xl text-xl font-bold font-body mb-2">Our Story</h2>
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className=''>
              <p className="text-black leading-relaxed text-justify" >
                A group of long-time friends came together with a simple vision: to share our passion for the outdoors with others. What began as occasional weekend hikes has evolved into a thriving community of adventure seekers. Each trip we organized taught us something new about leadership, risk assessment, and most importantly, how to create unforgettable experiences. As demand increased, we formalized our operations, but our core values remained unchanged. Today, we're proud to see how together, one by one, step, the summit has led us to where we are: a fast-growing adventure community.
              </p>
            </div>
            <div className="relative flex justify-center h-[320px] mx-2 sm:mx-0">
              <div 
                className="absolute w-[280px] h-[280px] -rotate-6 -left-4 top-4 transition-transform hover:rotate-0 duration-300 z-10"
                style={{ transformOrigin: 'center center' }}
              >
                <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
                  <Image 
                    src="https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg"
                    alt="Group hiking"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 280px"
                  />
                </div>
              </div>
              <div 
                className="absolute w-[280px] h-[280px] rotate-6 -right-4 top-4 transition-transform hover:rotate-0 duration-300"
                style={{ transformOrigin: 'center center' }}
              >
                <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
                  <Image 
                    src="https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg"
                    alt="Mountain view"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 280px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission */}
        <section className="mb-20 bg-[#CFE8D9] rounded-2xl p-8">
          <h2 className="text-2xl font-bold font-body mb-6 text-center">Our Mission</h2>
          <p className="text-black leading-relaxed text-justify">
            At Diverse Creations, we believe that time spent in nature is time well-lived. Our mission is to make accessible, memorable outdoor experiences that inspire a deeper connection with the natural world and foster community through shared growth. We aim to break down cultural and social barriers that limit access to extraordinary experiences, while maintaining the highest standards of safety, sustainability, and respect for the environment.
          </p>
        </section>

        {/* Our Values */}
     <section className="mb-20">
  <h2 className="text-2xl font-bold font-body mb-10 text-center">Our Values</h2>
  <div className="grid md:grid-cols-2 gap-8 items-start">
    {/* Left - Image */}
    <div className="w-full">
      <div className="relative rounded-2xl overflow-hidden w-full h-[500px]">
        <Image
          src="https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg"
          alt="Team values"
          fill
          className="object-cover"
        />
      </div>
    </div>

    {/* Right - Text Content */}
    <div className="space-y-6 mt-2">
      <div className="bg-white p-5 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold mb-2 font-body">Inclusiveness and Nature</h3>
        <p className="text-black">
          We practice and teach Leave No Trace principles, and partner with conservation organizations to protect the wild spaces we love.
        </p>
      </div>
      <div className="bg-white p-5 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold mb-2 font-body">Leadership</h3>
        <p className="text-black">
          We foster an openness to discovery. We design events for all experience levels while maintaining high standards for professionalism.
        </p>
      </div>
      <div className="bg-white p-5 rounded-lg shadow-sm">
        <h3 className="text-xl font-bold mb-2 font-body">Safety</h3>
        <p className="text-black">
          Our experienced guides prioritize participant safety while encouraging appropriate challenge and adventure.
        </p>
      </div>
    </div>
  </div>
</section>


        {/* Meet Our Team */}
        <section className="">
          <h2 className="text-2xl font-bold font-body mb-12 flex justify-center">Meet Our Team</h2>
          <div className="grid grid-cols-2  md:grid-cols-4 gap-6">
            {[
              {
                name: 'David Doe',
                role: 'Lead Guide',
                image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg',
                experience: 'Guide with 10+ years of experience. Certified in wilderness first aid and navigation.'
              },
              {
                name: 'John Doe',
                role: 'Adventure Specialist',
                image: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg',
                experience: 'Guide with 8+ years of experience. Certified in wilderness first aid and navigation.'
              },
              {
                name: 'Smith',
                role: 'Safety Officer',
                image: 'https://images.pexels.com/photos/2526025/pexels-photo-2526025.jpeg',
                experience: 'Guide with 12+ years of experience. Certified in wilderness first aid and navigation.'
              },
              {
                name: 'Tyler',
                role: 'Community Manager',
                image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg',
                experience: 'Guide with 6+ years of experience. Certified in wilderness first aid and navigation.'
              }
            ].map((member) => (
              <div key={member.name} className="bg-white  rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <Image 
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold font-body mb-1">{member.name}</h3>
                  <p className="text-sm text-gray-400 mb-2">{member.role}</p>
                  <p className="text-xs text-black">{member.experience}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}