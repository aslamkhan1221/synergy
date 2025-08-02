// Mock data for Synergy Sports Academy

export const sportsPrograms = [
  {
    id: 1,
    name: "Football Training",
    category: "team-sports",
    description: "Intensive football training program focusing on skills, strategy, and teamwork.",
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=800&h=600&fit=crop",
    duration: "12 weeks",
    ageGroup: "8-18 years",
    price: "$299/month",
    features: ["Professional Coaching", "Match Analysis", "Physical Conditioning"]
  },
  {
    id: 2,
    name: "Basketball Academy",
    category: "team-sports",
    description: "Complete basketball development program for all skill levels.",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=600&fit=crop",
    duration: "10 weeks",
    ageGroup: "6-16 years",
    price: "$259/month",
    features: ["Shooting Techniques", "Game Strategy", "Team Play"]
  },
  {
    id: 3,
    name: "Tennis Mastery",
    category: "individual-sports",
    description: "One-on-one and group tennis coaching for technique refinement.",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop",
    duration: "8 weeks",
    ageGroup: "5-17 years",
    price: "$199/month",
    features: ["Serve Mastery", "Court Movement", "Mental Game"]
  },
  {
    id: 4,
    name: "Swimming Excellence",
    category: "individual-sports",
    description: "Comprehensive swimming program from basics to competitive levels.",
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&h=600&fit=crop",
    duration: "6 weeks",
    ageGroup: "4-18 years",
    price: "$179/month",
    features: ["Stroke Technique", "Endurance Training", "Water Safety"]
  },
  {
    id: 5,
    name: "Track & Field",
    category: "athletics",
    description: "Complete track and field training covering multiple disciplines.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    duration: "14 weeks",
    ageGroup: "10-18 years",
    price: "$229/month",
    features: ["Sprint Training", "Field Events", "Endurance Building"]
  },
  {
    id: 6,
    name: "Martial Arts",
    category: "combat-sports",
    description: "Traditional martial arts training focusing on discipline and technique.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&h=600&fit=crop",
    duration: "Ongoing",
    ageGroup: "5-adult",
    price: "$149/month",
    features: ["Self Defense", "Discipline Training", "Belt Progression"]
  }
];

export const upcomingEvents = [
  {
    id: 1,
    title: "Annual Sports Championship",
    date: "2025-08-15",
    time: "09:00 AM",
    location: "Main Stadium",
    category: "championship",
    description: "Join us for our biggest sporting event of the year featuring all programs.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop",
    registrationRequired: true
  },
  {
    id: 2,
    title: "Summer Sports Camp",
    date: "2025-07-20",
    time: "08:00 AM",
    location: "Academy Grounds",
    category: "camp",
    description: "Intensive 5-day sports camp for young athletes aged 8-16.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop",
    registrationRequired: true
  },
  {
    id: 3,
    title: "Parent-Child Sports Day",
    date: "2025-09-10",
    time: "10:00 AM",
    location: "Recreation Center",
    category: "family",
    description: "Fun-filled day of sports activities for families.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=400&fit=crop",
    registrationRequired: false
  }
];

export const gallery = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    title: "Track Training Session",
    category: "training"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop",
    title: "Basketball Championship",
    category: "events"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600&h=400&fit=crop",
    title: "Football Practice",
    category: "training"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&h=400&fit=crop",
    title: "Swimming Competition",
    category: "events"
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop",
    title: "Tennis Tournament",
    category: "events"
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=600&h=400&fit=crop",
    title: "Martial Arts Demonstration",
    category: "training"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Parent",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b524?w=150&h=150&fit=crop&crop=face",
    quote: "Synergy Sports Academy has transformed my daughter's athletic abilities and confidence. The coaches are exceptional!"
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "Student Athlete",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote: "The training programs here are world-class. I've improved my performance dramatically in just a few months."
  },
  {
    id: 3,
    name: "Lisa Rodriguez",
    role: "Parent",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote: "Amazing facilities and dedicated staff. My son loves coming here and has made great friends too!"
  }
];

export const stats = [
  {
    id: 1,
    number: 500,
    label: "Students Trained",
    suffix: "+"
  },
  {
    id: 2,
    number: 15,
    label: "Sports Programs",
    suffix: ""
  },
  {
    id: 3,
    number: 25,
    label: "Expert Coaches",
    suffix: "+"
  },
  {
    id: 4,
    number: 10,
    label: "Years Experience",
    suffix: ""
  }
];

export const coaches = [
  {
    id: 1,
    name: "Coach David Martinez",
    specialty: "Football & Soccer",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop&crop=face",
    qualifications: ["UEFA License", "Youth Development Specialist"],
    description: "Former professional player with extensive experience in youth development."
  },
  {
    id: 2,
    name: "Coach Amanda Lee",
    specialty: "Basketball & Volleyball",
    experience: "8 years",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop&crop=face",
    qualifications: ["NCAA Level Coach", "Sports Psychology Certified"],
    description: "Specializes in team dynamics and mental preparation for competitive sports."
  },
  {
    id: 3,
    name: "Coach Robert Kim",
    specialty: "Swimming & Diving",
    experience: "15 years",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop&crop=face",
    qualifications: ["Olympic Training Experience", "Water Safety Instructor"],
    description: "Former Olympic swimmer dedicated to developing technique and endurance."
  }
];

export const facilities = [
  {
    id: 1,
    name: "Olympic-Size Swimming Pool",
    description: "State-of-the-art swimming facility with temperature control and safety features.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&h=400&fit=crop",
    features: ["8 Lane Pool", "Diving Boards", "Heated Water"]
  },
  {
    id: 2,
    name: "Indoor Basketball Courts",
    description: "Professional-grade courts with excellent lighting and sound systems.",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop",
    features: ["2 Full Courts", "Professional Hoops", "Spectator Seating"]
  },
  {
    id: 3,
    name: "Football Training Ground",
    description: "Full-size natural grass field with modern drainage and lighting.",
    image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=600&h=400&fit=crop",
    features: ["Natural Grass", "Floodlights", "Training Equipment"]
  },
  {
    id: 4,
    name: "Fitness & Conditioning Center",
    description: "Modern gym equipment focused on sports performance and injury prevention.",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop",
    features: ["Cardio Equipment", "Strength Training", "Recovery Zone"]
  }
];