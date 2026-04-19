import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import Service from '../models/Service.js';
import Project from '../models/Project.js';
import BlogPost from '../models/BlogPost.js';

dotenv.config({ path: '../../.env' });

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lcc_database');
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await Admin.deleteMany({});
    await Service.deleteMany({});
    await Project.deleteMany({});
    await BlogPost.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create default admin
    const admin = await Admin.create({
      email: 'admin@lcc.lk',
      password: 'Admin@123',
      name: 'LCC Admin',
      role: 'superadmin'
    });

    console.log('✅ Created admin:', admin.email);

    // Create services
    const services = await Service.insertMany([
      {
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies',
        icon: '🌐',
        category: 'web',
        features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Secure'],
        pricing: 'Starting from $999',
        order: 1
      },
      {
        title: 'Mobile App Development',
        description: 'Native and cross-platform mobile applications for iOS and Android',
        icon: '📱',
        category: 'mobile',
        features: ['iOS & Android', 'React Native', 'Flutter', 'Native Performance'],
        pricing: 'Starting from $1,999',
        order: 2
      },
      {
        title: 'Software Development',
        description: 'Custom software solutions tailored to your business needs',
        icon: '💻',
        category: 'software',
        features: ['Custom Solutions', 'Scalable Architecture', 'API Integration', 'Cloud Ready'],
        pricing: 'Custom Quote',
        order: 3
      },
      {
        title: 'Cloud Solutions',
        description: 'Cloud infrastructure setup, migration, and management services',
        icon: '☁️',
        category: 'cloud',
        features: ['AWS', 'Azure', 'Google Cloud', 'DevOps'],
        pricing: 'Starting from $499/month',
        order: 4
      },
      {
        title: 'Digital Marketing',
        description: 'SEO, social media marketing, and digital advertising campaigns',
        icon: '🚀',
        category: 'marketing',
        features: ['SEO', 'Social Media', 'PPC Ads', 'Content Marketing'],
        pricing: 'Starting from $299/month',
        order: 5
      },
      {
        title: 'UI/UX Design',
        description: 'Beautiful and intuitive user interface and experience design',
        icon: '🎨',
        category: 'design',
        features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design'],
        pricing: 'Starting from $799',
        order: 6
      }
    ]);

    console.log(`✅ Created ${services.length} services`);

    // Create projects
    const projects = await Project.insertMany([
      {
        title: 'E-Commerce Platform',
        description: 'Full-featured online shopping platform with payment integration',
        category: 'web',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        featured: true,
        status: 'completed',
        completedDate: new Date('2024-01-15')
      },
      {
        title: 'Mobile Banking App',
        description: 'Secure mobile banking application with biometric authentication',
        category: 'mobile',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800',
        technologies: ['React Native', 'Firebase', 'Node.js'],
        featured: true,
        status: 'completed',
        completedDate: new Date('2024-02-20')
      },
      {
        title: 'CRM Software',
        description: 'Customer relationship management system for enterprise clients',
        category: 'software',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
        technologies: ['Vue.js', 'Laravel', 'MySQL'],
        featured: false,
        status: 'completed',
        completedDate: new Date('2024-03-10')
      },
      {
        title: 'Cloud Migration Project',
        description: 'Migrated legacy infrastructure to AWS cloud platform',
        category: 'cloud',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
        technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
        featured: false,
        status: 'completed',
        completedDate: new Date('2024-04-05')
      }
    ]);

    console.log(`✅ Created ${projects.length} projects`);

    // Create blog posts
    const blogPosts = await BlogPost.insertMany([
      {
        title: 'The Future of Web Development in 2026',
        content: 'Exploring the latest trends and technologies shaping the future of web development...',
        excerpt: 'Discover the cutting-edge technologies that will define web development in 2026',
        category: 'technology',
        tags: ['web development', 'trends', 'technology'],
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: '10 Tips for Better UI/UX Design',
        content: 'Learn the essential principles of creating beautiful and functional user interfaces...',
        excerpt: 'Master the art of UI/UX design with these proven tips and techniques',
        category: 'design',
        tags: ['design', 'ui', 'ux', 'tips'],
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'Why Your Business Needs a Mobile App',
        content: 'Understanding the importance of mobile presence in today\'s digital landscape...',
        excerpt: 'Discover how a mobile app can transform your business and reach more customers',
        category: 'business',
        tags: ['mobile', 'business', 'strategy'],
        isPublished: true,
        publishedAt: new Date()
      }
    ]);

    console.log(`✅ Created ${blogPosts.length} blog posts`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Admin Credentials:');
    console.log('   Email: admin@lcc.lk');
    console.log('   Password: Admin@123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedData());
