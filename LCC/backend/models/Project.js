import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Project description is required']
  },
  category: {
    type: String,
    required: true,
    enum: ['web', 'mobile', 'software', 'cloud', 'marketing', 'other']
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800'
  },
  technologies: [{
    type: String
  }],
  link: {
    type: String
  },
  githubLink: {
    type: String
  },
  featured: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['completed', 'ongoing', 'planned'],
    default: 'completed'
  },
  client: {
    type: String
  },
  completedDate: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
