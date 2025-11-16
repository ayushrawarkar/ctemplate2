'use client'
import { useState, useEffect } from 'react';

export default function TechCommunityPortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Tech Community Details
  const community = {
    name: "CodeCrafters Collective",
    tagline: "Where developers learn, build, and grow together",
    description: "A vibrant community of developers, designers, and tech enthusiasts dedicated to collaborative learning and innovation.",
    founded: "2018",
    members: "15,000+",
    location: "Global (Online)",
    website: "www.codecrafters.dev",
    email: "community@codecrafters.dev",
    discord: "discord.gg/codecrafters"
  };

  // Community Stats
  const communityStats = [
    { number: "15K+", label: "Members", icon: "👥" },
    { number: "500+", label: "Projects Built", icon: "💻" },
    { number: "200+", label: "Events Hosted", icon: "🎪" },
    { number: "50+", label: "Countries", icon: "🌎" }
  ];

  // Community Activities
  const activities = [
    {
      id: 1,
      title: "Weekly Code Jams",
      description: "Collaborative coding sessions where members work on fun projects together",
      frequency: "Every Saturday",
      participants: "100-200 members weekly",
      platform: "Discord + GitHub",
      icon: "👨‍💻"
    },
    {
      id: 2,
      title: "Tech Talk Tuesdays",
      description: "Expert-led sessions on cutting-edge technologies and best practices",
      frequency: "Weekly",
      participants: "300+ attendees",
      platform: "Zoom + YouTube",
      icon: "🎤"
    },
    {
      id: 3,
      title: "Open Source Saturdays",
      description: "Contribute to open source projects with mentorship from experienced developers",
      frequency: "Monthly",
      participants: "150+ contributors",
      platform: "GitHub",
      icon: "🔓"
    },
    {
      id: 4,
      title: "Career Growth Workshops",
      description: "Resume reviews, interview prep, and career advancement strategies",
      frequency: "Bi-weekly",
      participants: "200+ members",
      platform: "Discord Stages",
      icon: "🚀"
    }
  ];

  // Success Stories
  const successStories = [
    {
      name: "Alex Thompson",
      role: "Full Stack Developer",
      story: "Started as a beginner, now leading a team of 10 developers. The community's mentorship program changed my career.",
      achievement: "Promoted to Tech Lead",
      joinDate: "2019"
    },
    {
      name: "Sarah Chen",
      role: "Frontend Developer",
      story: "Landed my dream job at a FAANG company after participating in mock interviews and resume workshops.",
      achievement: "Hired at Google",
      joinDate: "2020"
    },
    {
      name: "Mike Rodriguez",
      role: "Open Source Maintainer",
      story: "The open source program helped me launch my first successful npm package with 50K+ weekly downloads.",
      achievement: "Successful OSS Project",
      joinDate: "2021"
    }
  ];

  // Leadership Team
  const leadership = [
    {
      name: "Dr. Emily Watson",
      role: "Community Director",
      bio: "Former Google engineer passionate about developer education",
      expertise: ["Community Building", "Technical Education", "Open Source"],
      avatar: "👩‍💼"
    },
    {
      name: "James Kumar",
      role: "Technical Lead",
      bio: "Full-stack developer with 10+ years of experience",
      expertise: ["React", "Node.js", "DevOps"],
      avatar: "👨‍🔬"
    },
    {
      name: "Lisa Park",
      role: "Events Coordinator",
      bio: "Community manager specializing in virtual events",
      expertise: ["Event Planning", "Community Engagement", "Content Creation"],
      avatar: "👩‍🎤"
    }
  ];

  // Upcoming Events
  const upcomingEvents = [
    {
      title: "React 18 Deep Dive",
      date: "March 15, 2024",
      time: "6:00 PM PST",
      speaker: "Sophie Martinez (React Core Team)",
      type: "Tech Talk",
      spots: "Unlimited"
    },
    {
      title: "AI/ML Hackathon",
      date: "March 22-24, 2024",
      time: "All Weekend",
      speaker: "Multiple Mentors",
      type: "Hackathon",
      spots: "500 participants"
    },
    {
      title: "Career Fair 2024",
      date: "April 5, 2024",
      time: "10:00 AM - 4:00 PM PST",
      speaker: "20+ Hiring Companies",
      type: "Career Event",
      spots: "1000+ attendees"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'activities', 'success', 'events', 'join'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 text-gray-800">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-200">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-blue-600">{community.name}</div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'activities', 'success', 'events', 'join'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`transition-all duration-300 ${
                    activeSection === section
                      ? 'text-blue-600 font-semibold'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>

            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 bg-white p-4 rounded-lg border border-gray-200">
              {['home', 'about', 'activities', 'success', 'events', 'join'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className="block py-2 px-4 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6 text-center">
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center text-white text-4xl">
            💻
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800">
            {community.name}
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-600 mb-8 font-semibold max-w-3xl mx-auto">
            {community.tagline}
          </p>

          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            {community.description}
          </p>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            {communityStats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-blue-100">
                <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
                <div className="text-blue-500 mt-2 text-xl">{stat.icon}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#join" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Join Our Community
            </a>
            <a 
              href="#activities" 
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors font-semibold"
            >
              See Activities
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">About Our Community</h2>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Our Story</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Founded in {community.founded}, {community.name} started as a small Discord server with 50 developers 
                  passionate about learning together. Today, we're a global community of {community.members} members 
                  across {communityStats[3].number} countries.
                </p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  We believe that the best learning happens in community. Through collaborative projects, 
                  mentorship, and shared experiences, we help each other grow as developers and professionals.
                </p>

                <div className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white p-6 rounded-xl">
                  <h4 className="text-xl font-bold mb-4">Our Values</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <span>🤝</span>
                      <span>Collaboration</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>🌱</span>
                      <span>Growth</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>💡</span>
                      <span>Innovation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>❤️</span>
                      <span>Support</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6 text-gray-800">Leadership Team</h3>
                <div className="space-y-6">
                  {leadership.map((leader, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl">
                      <div className="text-3xl">{leader.avatar}</div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{leader.name}</h4>
                        <p className="text-blue-600 text-sm mb-2">{leader.role}</p>
                        <p className="text-gray-600 text-sm mb-3">{leader.bio}</p>
                        <div className="flex flex-wrap gap-2">
                          {leader.expertise.map((skill, skillIndex) => (
                            <span key={skillIndex} className="bg-white px-2 py-1 rounded text-xs text-blue-700">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Community Activities</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {activities.map((activity) => (
              <div key={activity.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-4xl">{activity.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{activity.title}</h3>
                    <p className="text-gray-600">{activity.description}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-gray-500">Frequency</span>
                    <span className="font-semibold text-blue-600">{activity.frequency}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                    <span className="text-gray-500">Participants</span>
                    <span className="font-semibold text-blue-600">{activity.participants}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">Platform</span>
                    <span className="font-semibold text-blue-600">{activity.platform}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="success" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Success Stories</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100">
                <div className="text-blue-600 text-4xl mb-4">"</div>
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  {story.story}
                </p>
                <div className="border-t border-blue-200 pt-4">
                  <div className="font-semibold text-gray-800">{story.name}</div>
                  <div className="text-blue-600 text-sm mb-2">{story.role}</div>
                  <div className="text-gray-500 text-sm">Achievement: {story.achievement}</div>
                  <div className="text-gray-400 text-xs mt-1">Member since {story.joinDate}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="events" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Upcoming Events</h2>
          
          <div className="max-w-4xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6 last:mb-0">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <span>📅</span>
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>⏰</span>
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>🎤</span>
                        <span>{event.speaker}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {event.type}
                    </span>
                    <span className="text-gray-500 text-sm">{event.spots}</span>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-20 bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Developer Community</h2>
            <p className="text-xl mb-12 text-blue-100">
              Connect with developers worldwide and accelerate your growth
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-4">For Beginners</h3>
                <ul className="text-blue-100 space-y-2 text-left">
                  <li>• Guided learning paths</li>
                  <li>• Mentor matching</li>
                  <li>• Beginner-friendly projects</li>
                  <li>• Code review sessions</li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold mb-4">For Intermediate</h3>
                <ul className="text-blue-100 space-y-2 text-left">
                  <li>• Advanced workshops</li>
                  <li>• Project collaborations</li>
                  <li>• Career advancement</li>
                  <li>• Leadership opportunities</li>
                </ul>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-bold mb-4">For Experts</h3>
                <ul className="text-blue-100 space-y-2 text-left">
                  <li>• Mentorship programs</li>
                  <li>• Speaking opportunities</li>
                  <li>• Open source leadership</li>
                  <li>• Industry connections</li>
                </ul>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Get Started Today</h3>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div>
                  <h4 className="font-semibold mb-4">Quick Join</h4>
                  <div className="space-y-4">
                    <a href={community.discord} className="w-full bg-white text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold flex items-center justify-center gap-2">
                      <span>Join Discord</span>
                      <span>💬</span>
                    </a>
                    <a href={community.website} className="w-full border border-white text-white py-3 rounded-lg hover:bg-white/10 transition-colors font-semibold flex items-center justify-center gap-2">
                      <span>Visit Website</span>
                      <span>🌐</span>
                    </a>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Stay Updated</h4>
                  <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="Your email"
                      className="flex-1 bg-white/10 border border-white/30 rounded-lg px-4 py-3 text-white placeholder-blue-200 focus:outline-none focus:border-white"
                    />
                    <button className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-xl font-bold text-blue-400 mb-4">{community.name}</div>
              <p className="text-gray-400 text-sm">{community.tagline}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <a href="#activities" className="block hover:text-white transition-colors">Activities</a>
                <a href="#events" className="block hover:text-white transition-colors">Events</a>
                <a href="#success" className="block hover:text-white transition-colors">Success Stories</a>
                <a href="#join" className="block hover:text-white transition-colors">Join Us</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>Discord: {community.discord}</div>
                <div>Email: {community.email}</div>
                <div>Website: {community.website}</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow</h4>
              <div className="flex gap-4">
                {['GitHub', 'Twitter', 'LinkedIn', 'YouTube'].map((social) => (
                  <a key={social} href="#" className="text-gray-400 hover:text-white transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} {community.name}. Building the future of tech, together.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}