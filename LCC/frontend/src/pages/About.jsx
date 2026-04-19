import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="section-title">About Us</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We are a team of passionate developers, designers, and innovators dedicated to creating exceptional digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <h2 className="text-3xl font-bold mb-4 text-gradient">Our Mission</h2>
            <p className="text-gray-400 leading-relaxed">
              To empower businesses with cutting-edge technology solutions that drive growth, innovation, and success in the digital age.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="card"
          >
            <h2 className="text-3xl font-bold mb-4 text-gradient">Our Vision</h2>
            <p className="text-gray-400 leading-relaxed">
              To be the leading software development company recognized for delivering innovative, scalable, and transformative digital solutions worldwide.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card text-center"
        >
          <h2 className="text-3xl font-bold mb-8">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🚀', title: 'Innovation', desc: 'Cutting-edge solutions' },
              { icon: '💎', title: 'Quality', desc: 'Excellence in every detail' },
              { icon: '🤝', title: 'Partnership', desc: 'Your success is our goal' }
            ].map((item, index) => (
              <div key={index} className="p-6">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
