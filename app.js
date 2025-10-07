// Modern ACMP Club Application - Enhanced JavaScript
// All functionality with modern features and gamification

// Enhanced Mock Data from JSON
const mockData = {
  users: [
    {
      id: 1,
      name: "Ahmed Al-Rashid",
      email: "ahmed.rashid@udst.edu.qa",
      password: "student123",
      role: "student",
      level: 7,
      xp: 2350,
      nextLevelXp: 3000,
      streak: 23,
      maxStreak: 45,
      joinDate: "2025-02-15",
      lastActive: "2025-10-07T13:30:00Z",
      avatar: "👨‍💻",
      profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      bio: "Computer Science student passionate about AI and web development. Always eager to learn new technologies and solve complex problems!",
      college: "College of Computing and Information Technology",
      major: "Computer Science",
      graduationYear: 2027,
      location: "Doha, Qatar",
      github: "ahmed-rashid-dev",
      linkedin: "ahmed-al-rashid",
      badges: ["Python Novice", "Event Enthusiast", "Community Helper", "30-Day Streak", "Web Developer"],
      skills: {
        Programming: 75,
        "AI/ML": 45,
        Cybersecurity: 30,
        "Data Science": 60,
        "Soft Skills": 80,
        "Web Development": 85
      },
      completedCourses: [
        {id: 1, title: "Python Fundamentals", completedDate: "2025-03-01", xpEarned: 250, grade: "A", certificate: true},
        {id: 2, title: "Web Development Essentials", completedDate: "2025-04-15", xpEarned: 300, grade: "A+", certificate: true}
      ],
      currentCourses: [3, 4],
      registeredEvents: [1, 2],
      totalCoursesCompleted: 2,
      totalEventsAttended: 8,
      forumPosts: 23,
      helpfulAnswers: 15,
      achievements: [
        {name: "First Course Completed", description: "Completed your first ACMP course", date: "2025-03-01", xp: 100, badge: "Python Novice", category: "Learning"},
        {name: "Community Helper", description: "Helped 10+ fellow students in forums", date: "2025-03-15", xp: 50, badge: "Community Helper", category: "Community"},
        {name: "30-Day Streak", description: "Maintained consistent learning for 30 days", date: "2025-04-01", xp: 200, badge: "30-Day Streak", category: "Engagement"},
        {name: "Web Development Master", description: "Mastered web development fundamentals", date: "2025-04-15", xp: 150, badge: "Web Developer", category: "Skills"},
        {name: "Event Enthusiast", description: "Attended 5+ ACMP events", date: "2025-05-01", xp: 100, badge: "Event Enthusiast", category: "Participation"}
      ],
      recentActivity: [
        {type: "course_progress", description: "Completed Module 2 of Machine Learning Intro", date: "2025-10-07T09:15:00Z", xp: 35},
        {type: "forum_post", description: "Helped student with Python debugging", date: "2025-10-06T16:22:00Z", xp: 15},
        {type: "challenge_completed", description: "Solved Daily Python Challenge", date: "2025-10-06T08:30:00Z", xp: 25},
        {type: "streak_milestone", description: "Reached 23-day learning streak", date: "2025-10-05T07:45:00Z", xp: 50},
        {type: "badge_earned", description: "Earned Community Helper badge", date: "2025-10-04T14:20:00Z", xp: 100}
      ],
      notifications: [
        {id: 1, title: "🔥 Daily Challenge Available!", message: "Your daily Python problem is ready", type: "challenge", read: false, time: "2 hours ago"},
        {id: 2, title: "⏰ Event Registration Reminder", message: "AI Ethics Workshop registration closes in 2 days", type: "event", read: false, time: "5 hours ago"},
        {id: 3, title: "🎉 New Achievement!", message: "You earned the Community Helper badge", type: "achievement", read: true, time: "1 day ago"}
      ]
    },
    {
      id: 2,
      name: "Fatima Al-Kuwari",
      email: "fatima.kuwari@udst.edu.qa",
      password: "admin123",
      role: "admin",
      level: 15,
      xp: 6750,
      nextLevelXp: 8000,
      streak: 67,
      maxStreak: 89,
      joinDate: "2024-09-01",
      avatar: "👩‍💻",
      college: "College of Engineering Technology",
      badges: ["JavaScript Expert", "Hackathon Champion", "Mentor Supreme", "90-Day Streak", "AI Pioneer", "Leadership", "Community Leader"],
      skills: {
        Programming: 95,
        "AI/ML": 90,
        Cybersecurity: 75,
        "Data Science": 88,
        "Soft Skills": 98,
        Leadership: 95,
        Research: 85
      }
    }
  ],
  courses: [
    {
      id: 1,
      title: "Python Fundamentals",
      description: "Master Python programming from basics to advanced concepts with hands-on projects and real-world applications",
      difficulty: "Beginner",
      xpReward: 250,
      duration: "4 weeks",
      estimatedHours: 20,
      skills: ["Programming"],
      instructor: "Dr. Sarah Ahmed",
      enrolled: 156,
      capacity: 200,
      rating: 4.8,
      totalRatings: 124,
      badge: "Python Novice",
      image: "🐍",
      color: "#3776ab",
      progress: 55,
      modules: [
        {id: 1, name: "Introduction to Python", duration: "2 hours", xp: 30, completed: true},
        {id: 2, name: "Variables and Data Types", duration: "3 hours", xp: 35, completed: true},
        {id: 3, name: "Control Structures", duration: "4 hours", xp: 40, completed: true},
        {id: 4, name: "Functions and Modules", duration: "3 hours", xp: 45, completed: false},
        {id: 5, name: "Object-Oriented Programming", duration: "5 hours", xp: 50, completed: false},
        {id: 6, name: "Final Project", duration: "3 hours", xp: 50, completed: false}
      ]
    },
    {
      id: 2,
      title: "Web Development Essentials",
      description: "Build modern, responsive websites using HTML5, CSS3, JavaScript, and popular frameworks",
      difficulty: "Beginner",
      xpReward: 300,
      duration: "5 weeks",
      estimatedHours: 25,
      skills: ["Programming", "Web Development"],
      instructor: "Prof. Ahmed Al-Mannai",
      enrolled: 134,
      capacity: 180,
      rating: 4.7,
      totalRatings: 98,
      badge: "Web Developer",
      image: "🌐",
      color: "#e34c26",
      progress: 100
    },
    {
      id: 3,
      title: "Machine Learning Fundamentals",
      description: "Explore the fascinating world of AI and machine learning algorithms with practical implementations",
      difficulty: "Intermediate",
      xpReward: 450,
      duration: "6 weeks",
      estimatedHours: 35,
      skills: ["AI/ML", "Data Science"],
      instructor: "Prof. Omar Hassan",
      enrolled: 89,
      capacity: 100,
      rating: 4.9,
      totalRatings: 67,
      badge: "ML Explorer",
      image: "🤖",
      color: "#ff6f00",
      progress: 30
    },
    {
      id: 4,
      title: "Cybersecurity Essentials",
      description: "Learn to protect digital assets and understand modern cybersecurity threats and defense strategies",
      difficulty: "Intermediate",
      xpReward: 400,
      duration: "5 weeks",
      estimatedHours: 30,
      skills: ["Cybersecurity"],
      instructor: "Dr. Khalid Al-Mansoori",
      enrolled: 124,
      capacity: 150,
      rating: 4.7,
      totalRatings: 87,
      badge: "Security Guardian",
      image: "🛡️",
      color: "#d32f2f",
      progress: 15
    },
    {
      id: 5,
      title: "Data Science with Python",
      description: "Analyze data and create insights using Python's powerful data science libraries and tools",
      difficulty: "Intermediate",
      xpReward: 425,
      duration: "6 weeks",
      estimatedHours: 32,
      skills: ["Data Science", "Programming"],
      instructor: "Dr. Maryam Al-Thani",
      enrolled: 78,
      capacity: 100,
      rating: 4.6,
      totalRatings: 61,
      badge: "Data Analyst",
      image: "📊",
      color: "#2196f3"
    },
    {
      id: 6,
      title: "Advanced JavaScript & React",
      description: "Master modern JavaScript ES6+ features and build dynamic web applications with React framework",
      difficulty: "Advanced",
      xpReward: 550,
      duration: "7 weeks",
      estimatedHours: 40,
      skills: ["Programming", "Web Development"],
      instructor: "Dr. Layla Bin Omair",
      enrolled: 67,
      capacity: 80,
      rating: 4.8,
      totalRatings: 52,
      badge: "JavaScript Expert",
      image: "⚡",
      color: "#f7df1e"
    }
  ],
  events: [
    {
      id: 1,
      title: "ACMP Hackathon 2025: AI Innovation Challenge",
      description: "Join Qatar's largest student hackathon! Build AI-powered solutions for real-world problems with industry mentors, exciting prizes, and networking opportunities.",
      date: "2025-11-15",
      endDate: "2025-11-16",
      time: "09:00 AM",
      location: "UDST Innovation Hub - Building A",
      type: "Competition",
      xpReward: 500,
      registrationDeadline: "2025-11-10",
      maxParticipants: 120,
      registered: 87,
      status: "Open",
      badge: "Hackathon Warrior",
      image: "💻",
      prizes: [
        {position: "1st Place", prize: "QAR 10,000 + Internship at Microsoft Qatar", icon: "🥇"},
        {position: "2nd Place", prize: "QAR 5,000 + Tech Gadgets", icon: "🥈"},
        {position: "3rd Place", prize: "QAR 2,500 + Course Vouchers", icon: "🥉"}
      ]
    },
    {
      id: 2,
      title: "AI Ethics Workshop: Building Responsible Technology",
      description: "Explore the ethical implications of AI development with leading industry experts, researchers, and policymakers. Learn to build technology that benefits society.",
      date: "2025-10-20",
      time: "02:00 PM",
      endTime: "05:00 PM",
      location: "Virtual - Zoom & YouTube Live",
      type: "Workshop",
      xpReward: 150,
      registrationDeadline: "2025-10-18",
      maxParticipants: 200,
      registered: 167,
      status: "Almost Full",
      badge: "Ethics Advocate",
      image: "🤝"
    },
    {
      id: 3,
      title: "Cybersecurity Capture The Flag (CTF)",
      description: "Test your cybersecurity skills in this competitive CTF challenge. Solve puzzles, crack codes, and defend against simulated cyber attacks!",
      date: "2025-12-01",
      time: "10:00 AM",
      location: "UDST Computer Labs - Building C",
      type: "Competition",
      xpReward: 400,
      registrationDeadline: "2025-11-25",
      maxParticipants: 80,
      registered: 34,
      status: "Open",
      badge: "Cyber Defender",
      image: "🛡️"
    },
    {
      id: 4,
      title: "Qatar Tech Career Fair 2025",
      description: "Connect with Qatar's leading tech companies! Network with recruiters, attend career talks, and discover internship and full-time job opportunities.",
      date: "2025-10-25",
      time: "10:00 AM",
      location: "UDST Main Auditorium & Exhibition Hall",
      type: "Career",
      xpReward: 100,
      registrationDeadline: "2025-10-22",
      maxParticipants: 300,
      registered: 234,
      status: "Open",
      badge: "Career Explorer",
      image: "💼"
    }
  ],
  badges: [
    {name: "Python Novice", description: "Completed Python Fundamentals course", icon: "🐍", rarity: "Common", color: "#4CAF50"},
    {name: "Web Developer", description: "Mastered web development essentials", icon: "🌐", rarity: "Common", color: "#2196F3"},
    {name: "JavaScript Expert", description: "Advanced JavaScript mastery achieved", icon: "⚡", rarity: "Rare", color: "#FF9800"},
    {name: "Event Enthusiast", description: "Attended 5+ ACMP events", icon: "🎪", rarity: "Common", color: "#E91E63"},
    {name: "Community Helper", description: "Helped 10+ peers in forums", icon: "🤝", rarity: "Uncommon", color: "#9C27B0"},
    {name: "30-Day Streak", description: "Maintained 30-day learning streak", icon: "🔥", rarity: "Uncommon", color: "#FF5722"},
    {name: "90-Day Streak", description: "Maintained 90-day learning streak", icon: "⚡", rarity: "Rare", color: "#FF9800"},
    {name: "Hackathon Champion", description: "Won first place in hackathon", icon: "🏆", rarity: "Epic", color: "#FFD700"},
    {name: "Mentor Supreme", description: "Mentored 10+ junior students", icon: "👨‍🏫", rarity: "Rare", color: "#3F51B5"},
    {name: "AI Pioneer", description: "Completed advanced AI courses", icon: "🤖", rarity: "Epic", color: "#9C27B0"},
    {name: "Security Guardian", description: "Mastered cybersecurity fundamentals", icon: "🛡️", rarity: "Uncommon", color: "#F44336"},
    {name: "Community Leader", description: "Outstanding community contributions", icon: "🌟", rarity: "Epic", color: "#FFD700"},
    {name: "Leadership", description: "Demonstrated exceptional leadership", icon: "👑", rarity: "Epic", color: "#9C27B0"}
  ],
  challenges: [
    {
      id: 1,
      title: "Daily Python Challenge",
      description: "Solve today's programming problem to maintain your coding streak!",
      type: "daily",
      xpReward: 25,
      difficulty: "Medium",
      timeLimit: 30,
      completed: false,
      timeRemaining: 18,
      problem: "Write a function that finds the second largest number in a list without using built-in sorting",
      skills: ["Programming"]
    },
    {
      id: 2,
      title: "AI Knowledge Quiz",
      description: "Test your understanding of machine learning concepts",
      type: "weekly",
      xpReward: 100,
      difficulty: "Hard",
      timeLimit: 45,
      completed: false,
      timeRemaining: 72,
      questions: 15,
      skills: ["AI/ML"]
    }
  ],
  forums: [
    {
      id: 1,
      title: "Python Help & Discussion",
      description: "Get help with Python programming and share your projects",
      posts: 234,
      members: 156,
      recentActivity: "2 minutes ago",
      category: "Programming"
    },
    {
      id: 2,
      title: "Career & Industry Insights",
      description: "Share career advice, job opportunities, and industry trends",
      posts: 167,
      members: 189,
      recentActivity: "15 minutes ago",
      category: "Career"
    },
    {
      id: 3,
      title: "AI & Machine Learning",
      description: "Discuss latest trends in AI and share ML projects",
      posts: 145,
      members: 98,
      recentActivity: "1 hour ago",
      category: "AI/ML"
    }
  ],
  studyGroups: [
    {
      id: 1,
      name: "Python Study Circle",
      description: "Weekly Python practice sessions",
      members: 12,
      maxMembers: 15,
      nextMeeting: "Every Monday 7 PM",
      topic: "Data Structures & Algorithms"
    },
    {
      id: 2,
      name: "AI Research Group",
      description: "Collaborative AI research and paper discussions",
      members: 8,
      maxMembers: 10,
      nextMeeting: "Fridays 6 PM",
      topic: "Neural Networks"
    }
  ],
  analytics: {
    totalUsers: 1456,
    activeUsers: 1023,
    dailyActiveUsers: 387,
    monthlyActiveUsers: 934,
    totalCourses: 28,
    completedCourses: 2847,
    totalEvents: 23,
    eventAttendance: 2156,
    averageSessionTime: 22.3,
    retentionRate: 82.7,
    courseCompletionRate: 78.5,
    averageXpPerUser: 2156,
    totalBadgesEarned: 5432,
    forumEngagement: 89.2,
    engagementTrends: [
      {date: "Oct 1", users: 298, sessions: 567, xpEarned: 12450},
      {date: "Oct 2", users: 312, sessions: 598, xpEarned: 13230},
      {date: "Oct 3", users: 334, sessions: 634, xpEarned: 14120},
      {date: "Oct 4", users: 356, sessions: 678, xpEarned: 15340},
      {date: "Oct 5", users: 387, sessions: 723, xpEarned: 16780},
      {date: "Oct 6", users: 365, sessions: 695, xpEarned: 15890},
      {date: "Oct 7", users: 372, sessions: 712, xpEarned: 16450}
    ]
  }
};

// Global State
let currentUser = null;
let currentPage = 'dashboard';
let searchTimeout = null;
let challengeTimer = null;
let charts = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 ACMP Club App Initializing...');
  initializeApp();
});

function initializeApp() {
  // Create particles background
  createParticlesBackground();
  
  // Show login page initially
  showLoginPage();
  
  // Setup all event listeners
  setupEventListeners();
  
  // Start background animations
  startBackgroundAnimations();
  
  console.log('✅ App initialized successfully');
}

// Particle Background Animation
function createParticlesBackground() {
  const particlesBg = document.getElementById('particles-bg');
  if (!particlesBg) return;
  
  // Create floating particles
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 6 + 2}px;
      height: ${Math.random() * 6 + 2}px;
      background: rgba(255, 255, 255, 0.${Math.floor(Math.random() * 5 + 1)});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
    `;
    particlesBg.appendChild(particle);
  }
}

function startBackgroundAnimations() {
  // Add dynamic CSS animation for particles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0% { transform: translateY(100vh) translateX(-50px); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(-100px) translateX(50px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// Event Listeners Setup
function setupEventListeners() {
  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  
  // Global search
  const searchInput = document.getElementById('globalSearch');
  if (searchInput) {
    searchInput.addEventListener('input', handleGlobalSearch);
    searchInput.addEventListener('focus', showSearchResults);
    searchInput.addEventListener('blur', hideSearchResults);
  }
  
  // Navigation - use event delegation
  document.addEventListener('click', function(event) {
    if (event.target.classList.contains('nav-link') || event.target.closest('.nav-link')) {
      const link = event.target.classList.contains('nav-link') ? event.target : event.target.closest('.nav-link');
      const page = link.getAttribute('data-page');
      if (page) {
        event.preventDefault();
        showPage(page);
      }
    }
    
    // Course and event filters
    if (event.target.classList.contains('filter-tab') || event.target.classList.contains('filter-btn')) {
      handleFilter(event);
    }
    
    // View toggles
    if (event.target.classList.contains('toggle-btn')) {
      handleViewToggle(event);
    }
  });
  
  // Course sort
  const courseSort = document.getElementById('courseSort');
  if (courseSort) {
    courseSort.addEventListener('change', handleCourseSort);
  }
  
  // Challenge timer
  startChallengeTimer();
  
  console.log('📡 Event listeners configured');
}

// Demo Credentials Fill
function fillDemoCredentials(type) {
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  
  if (type === 'student') {
    emailInput.value = 'ahmed.rashid@udst.edu.qa';
    passwordInput.value = 'student123';
  } else if (type === 'admin') {
    emailInput.value = 'fatima.kuwari@udst.edu.qa';
    passwordInput.value = 'admin123';
  }
  
  // Add visual feedback
  [emailInput, passwordInput].forEach(input => {
    input.style.background = 'rgba(0, 212, 170, 0.2)';
    setTimeout(() => {
      input.style.background = '';
    }, 1000);
  });
}

// Authentication
function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // Show loading
  showLoadingOverlay('Signing you in...');
  
  // Simulate authentication delay
  setTimeout(() => {
    const user = mockData.users.find(u => u.email === email);
    
    if (user && password) {
      currentUser = user;
      hideLoadingOverlay();
      showMainApp();
      showToast('🎉 Welcome back, ' + user.name + '!', 'success');
      
      // Play welcome sound effect (if available)
      playWelcomeAnimation();
    } else {
      hideLoadingOverlay();
      showToast('❌ Invalid credentials. Try the demo accounts!', 'error');
    }
  }, 1500);
}

function logout() {
  showLoadingOverlay('Signing you out...');
  
  setTimeout(() => {
    currentUser = null;
    currentPage = 'dashboard';
    
    // Reset all UI states
    resetAppState();
    
    hideLoadingOverlay();
    showLoginPage();
    showToast('👋 You have been logged out successfully.', 'info');
  }, 1000);
}

function resetAppState() {
  // Clear any running timers
  if (challengeTimer) clearInterval(challengeTimer);
  
  // Reset navigation
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  
  // Clear charts
  Object.values(charts).forEach(chart => chart.destroy());
  charts = {};
  
  // Hide admin elements
  document.body.classList.remove('admin-user');
}

// Page Management
function showLoginPage() {
  const loginPage = document.getElementById('loginPage');
  const mainApp = document.getElementById('mainApp');
  
  if (loginPage && mainApp) {
    loginPage.classList.add('active');
    mainApp.classList.remove('active');
    loginPage.style.display = 'block';
    mainApp.style.display = 'none';
  }
}

function showMainApp() {
  const loginPage = document.getElementById('loginPage');
  const mainApp = document.getElementById('mainApp');
  
  if (loginPage && mainApp) {
    loginPage.classList.remove('active');
    mainApp.classList.add('active');
    loginPage.style.display = 'none';
    mainApp.style.display = 'block';
  }
  
  // Update UI with user data
  updateUserInterface();
  
  // Show admin elements if user is admin
  if (currentUser.role === 'admin') {
    document.body.classList.add('admin-user');
  }
  
  // Initialize dashboard with animation
  setTimeout(() => {
    showPage('dashboard');
    animateWelcome();
  }, 100);
}

function showPage(page) {
  if (!currentUser) return;
  
  console.log('📄 Navigating to:', page);
  
  // Hide all pages
  document.querySelectorAll('.main-content').forEach(p => {
    p.style.display = 'none';
    p.classList.remove('active-page');
  });
  
  // Show target page
  const targetPage = document.getElementById(page + 'Page');
  if (targetPage) {
    targetPage.style.display = 'block';
    targetPage.classList.add('active-page');
    currentPage = page;
    
    // Update navigation
    updateNavigation(page);
    
    // Load page content with animation
    setTimeout(() => loadPageContent(page), 100);
    
    // Animate page entrance
    animatePageEntrance(targetPage);
  }
}

function updateNavigation(page) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-page') === page) {
      link.classList.add('active');
    }
  });
}

function animatePageEntrance(page) {
  page.style.opacity = '0';
  page.style.transform = 'translateY(20px)';
  
  setTimeout(() => {
    page.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    page.style.opacity = '1';
    page.style.transform = 'translateY(0)';
  }, 50);
}

// UI Updates
function updateUserInterface() {
  console.log('🎨 Updating UI for:', currentUser.name);
  
  // Navigation updates
  updateElement('userAvatar', currentUser.avatar);
  updateElement('userXP', `${currentUser.xp} XP`);
  updateElement('streakCount', currentUser.streak);
  updateElement('navUserName', currentUser.name.split(' ')[0]);
  updateElement('navUserLevel', currentUser.level);
  
  // Dashboard updates
  updateElement('userName', currentUser.name.split(' ')[0]);
  updateElement('userLevel', currentUser.level);
  updateElement('currentXP', currentUser.xp);
  updateElement('nextLevelXP', currentUser.nextLevelXp);
  updateElement('nextLevel', currentUser.level + 1);
  updateElement('streakDays', currentUser.streak);
  updateElement('totalCoursesCompleted', currentUser.totalCoursesCompleted);
  updateElement('totalEventsAttended', currentUser.totalEventsAttended);
  updateElement('totalBadges', currentUser.badges.length);
  
  // Profile updates
  updateElement('profileName', currentUser.name);
  updateElement('profileBio', currentUser.bio);
  updateElement('profileCollege', currentUser.college);
  updateElement('profileLocation', currentUser.location);
  updateElement('profileJoinDate', formatDate(currentUser.joinDate));
  updateElement('profileAvatar', currentUser.avatar);
  updateElement('profileLevel', currentUser.level);
  updateElement('profileXP', currentUser.xp);
  updateElement('profileStreak', currentUser.streak);
  
  // Update notifications
  updateNotifications();
  
  // Update XP progress ring
  updateXPProgress();
  
  // Update level ring
  updateLevelRing();
  
  console.log('✅ UI updated successfully');
}

function updateElement(id, value) {
  const element = document.getElementById(id);
  if (element && value !== undefined) {
    element.textContent = value;
  }
}

function updateXPProgress() {
  const progressRing = document.querySelector('.xp-ring-progress');
  if (progressRing && currentUser) {
    const percentage = (currentUser.xp / currentUser.nextLevelXp) * 100;
    progressRing.style.setProperty('--progress', percentage);
  }
}

function updateLevelRing() {
  const levelProgress = document.querySelector('.level-progress');
  if (levelProgress && currentUser) {
    const percentage = (currentUser.xp / currentUser.nextLevelXp) * 100;
    levelProgress.style.setProperty('--progress', percentage);
  }
}

// Page Content Loading
function loadPageContent(page) {
  console.log('📊 Loading content for:', page);
  
  switch(page) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'courses':
      loadCourses();
      break;
    case 'events':
      loadEvents();
      break;
    case 'community':
      loadCommunity();
      break;
    case 'profile':
      loadProfile();
      break;
    case 'admin':
      if (currentUser.role === 'admin') {
        loadAdmin();
      }
      break;
  }
}

// Dashboard Functions
function loadDashboard() {
  loadRecentActivity();
  loadSkillsRadar();
  generateStreakCalendar();
  updateChallengeTimer();
}

function loadRecentActivity() {
  const activityList = document.getElementById('recentActivity');
  if (!activityList || !currentUser.recentActivity) return;
  
  activityList.innerHTML = '';
  
  currentUser.recentActivity.slice(0, 5).forEach((activity, index) => {
    const activityElement = document.createElement('div');
    activityElement.className = 'activity-item';
    activityElement.style.animationDelay = `${index * 0.1}s`;
    
    const icon = getActivityIcon(activity.type);
    
    activityElement.innerHTML = `
      <div class="activity-icon">${icon}</div>
      <div class="activity-content">
        <div class="activity-title">${activity.description}</div>
        <div class="activity-description">${formatTimeAgo(activity.date)}</div>
      </div>
      <div class="activity-xp">+${activity.xp} XP</div>
    `;
    
    activityList.appendChild(activityElement);
  });
  
  // Animate activity items
  setTimeout(() => {
    activityList.querySelectorAll('.activity-item').forEach((item, index) => {
      setTimeout(() => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.3s ease';
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        }, 50);
      }, index * 100);
    });
  }, 100);
}

function getActivityIcon(type) {
  const icons = {
    course_progress: '📚',
    forum_post: '💬',
    challenge_completed: '🎯',
    streak_milestone: '🔥',
    badge_earned: '🏆',
    event_registered: '🎪',
    skill_improved: '📈'
  };
  return icons[type] || '⭐';
}

function loadSkillsRadar() {
  const canvas = document.getElementById('skillsRadarChart');
  if (!canvas || !currentUser.skills) return;
  
  const ctx = canvas.getContext('2d');
  
  // Destroy existing chart
  if (charts.skillsRadar) {
    charts.skillsRadar.destroy();
  }
  
  const skills = Object.keys(currentUser.skills);
  const values = Object.values(currentUser.skills);
  
  charts.skillsRadar = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: skills,
      datasets: [{
        label: 'Skill Level',
        data: values,
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        borderColor: 'rgba(102, 126, 234, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(102, 126, 234, 1)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          grid: {
            color: 'rgba(255, 255, 255, 0.2)'
          },
          angleLines: {
            color: 'rgba(255, 255, 255, 0.2)'
          },
          pointLabels: {
            color: 'white',
            font: {
              size: 11
            }
          },
          ticks: {
            display: false
          }
        }
      }
    }
  });
  
  // Update skills list
  const skillsList = document.getElementById('skillsList');
  if (skillsList) {
    skillsList.innerHTML = '';
    
    Object.entries(currentUser.skills).slice(0, 4).forEach(([skill, level]) => {
      const skillItem = document.createElement('div');
      skillItem.className = 'skill-item';
      skillItem.innerHTML = `
        <span class="skill-name">${skill}</span>
        <span class="skill-level">${level}%</span>
      `;
      skillsList.appendChild(skillItem);
    });
  }
}

function generateStreakCalendar() {
  const calendar = document.getElementById('streakCalendar');
  if (!calendar) return;
  
  calendar.innerHTML = '';
  
  // Generate last 7 days
  for (let i = 6; i >= 0; i--) {
    const day = document.createElement('div');
    day.className = 'calendar-day';
    
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    if (i === 0) {
      day.classList.add('today');
      day.textContent = '🔥';
    } else if (i <= currentUser.streak) {
      day.classList.add('completed');
      day.textContent = date.getDate();
    } else {
      day.textContent = date.getDate();
    }
    
    calendar.appendChild(day);
  }
}

// Challenge Timer
function startChallengeTimer() {
  updateChallengeTimer();
  challengeTimer = setInterval(updateChallengeTimer, 1000);
}

function updateChallengeTimer() {
  const timerElement = document.getElementById('challengeTimer');
  if (!timerElement) return;
  
  // Calculate time until end of day
  const now = new Date();
  const endOfDay = new Date(now);
  endOfDay.setHours(23, 59, 59, 999);
  
  const timeLeft = endOfDay - now;
  
  const hours = Math.floor(timeLeft / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
  
  timerElement.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Courses Functions
function loadCourses() {
  const coursesGrid = document.getElementById('coursesGrid');
  if (!coursesGrid) return;
  
  coursesGrid.innerHTML = '';
  
  mockData.courses.forEach((course, index) => {
    const courseCard = createCourseCard(course);
    courseCard.style.animationDelay = `${index * 0.1}s`;
    coursesGrid.appendChild(courseCard);
  });
  
  // Animate course cards
  setTimeout(() => {
    coursesGrid.querySelectorAll('.course-card').forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'all 0.5s ease';
      
      setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    });
  }, 100);
}

function createCourseCard(course) {
  const isEnrolled = currentUser.currentCourses.includes(course.id);
  const isCompleted = currentUser.completedCourses.some(c => c.id === course.id);
  
  const card = document.createElement('div');
  card.className = 'glass-card course-card';
  
  let buttonText, buttonClass, buttonAction;
  if (isCompleted) {
    buttonText = '🏆 View Certificate';
    buttonClass = 'completed';
    buttonAction = 'viewCertificate';
  } else if (isEnrolled) {
    buttonText = '📚 Continue Learning';
    buttonClass = 'continue';
    buttonAction = 'continueCourse';
  } else {
    buttonText = '🚀 Enroll Now';
    buttonClass = 'enroll';
    buttonAction = 'enrollCourse';
  }
  
  card.innerHTML = `
    <div class="course-header">
      <div class="difficulty-badge ${course.difficulty.toLowerCase()}">${course.difficulty}</div>
      <div class="course-icon">${course.image}</div>
      <h3 class="course-title">${course.title}</h3>
      <p class="course-description">${course.description}</p>
      <div class="course-meta">
        <div class="course-xp">+${course.xpReward} XP</div>
        <div class="course-rating">
          ⭐ ${course.rating} (${course.totalRatings})
        </div>
      </div>
    </div>
    
    ${(isEnrolled && course.progress !== undefined) ? `
      <div class="course-progress">
        <div class="progress-header">
          <span>Progress</span>
          <span>${course.progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${course.progress}%"></div>
        </div>
      </div>
    ` : ''}
    
    <div class="course-footer">
      <button class="course-btn ${buttonClass}" onclick="${buttonAction}(${course.id})">
        ${buttonText}
      </button>
    </div>
  `;
  
  return card;
}

// Events Functions
function loadEvents() {
  const eventsGrid = document.getElementById('eventsGrid');
  if (!eventsGrid) return;
  
  eventsGrid.innerHTML = '';
  
  mockData.events.forEach((event, index) => {
    const eventCard = createEventCard(event);
    eventCard.style.animationDelay = `${index * 0.1}s`;
    eventsGrid.appendChild(eventCard);
  });
  
  // Generate calendar
  generateEventsCalendar();
}

function createEventCard(event) {
  const eventDate = new Date(event.date);
  const isRegistered = currentUser.registeredEvents.includes(event.id);
  
  const card = document.createElement('div');
  card.className = 'glass-card event-card';
  
  const buttonText = isRegistered ? '✅ Registered' : '🎫 Register Now';
  const buttonDisabled = isRegistered || event.registered >= event.maxParticipants;
  
  card.innerHTML = `
    <div class="event-header">
      <div class="event-type ${event.type.toLowerCase()}">${event.type}</div>
      <div class="event-icon">${event.image}</div>
      <h3 class="event-title">${event.title}</h3>
      <p class="event-description">${event.description}</p>
      <div class="event-details">
        <div class="event-detail">📅 ${formatDate(event.date)} at ${event.time}</div>
        <div class="event-detail">📍 ${event.location}</div>
        <div class="event-detail">⭐ +${event.xpReward} XP</div>
        <div class="event-detail">⏰ Deadline: ${formatDate(event.registrationDeadline)}</div>
      </div>
    </div>
    
    <div class="event-footer">
      <div class="event-registration">
        <button class="modern-btn ${buttonDisabled ? 'secondary' : 'primary'}" 
                ${buttonDisabled ? 'disabled' : `onclick="registerForEvent(${event.id})"`}>
          ${buttonText}
        </button>
        <span class="registration-status">${event.registered}/${event.maxParticipants} registered</span>
      </div>
      <div class="event-status ${event.status.toLowerCase().replace(' ', '-')}">${event.status}</div>
    </div>
  `;
  
  return card;
}

function generateEventsCalendar() {
  // Simple calendar implementation
  const calendarGrid = document.getElementById('calendarGrid');
  if (!calendarGrid) return;
  
  calendarGrid.innerHTML = '';
  
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  // Create calendar days for current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  
  // Add day headers
  const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  dayHeaders.forEach(day => {
    const dayHeader = document.createElement('div');
    dayHeader.textContent = day;
    dayHeader.style.cssText = `
      padding: 0.5rem;
      text-align: center;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.8);
      background: rgba(255, 255, 255, 0.1);
      border-radius: 4px;
    `;
    calendarGrid.appendChild(dayHeader);
  });
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement('div');
    calendarGrid.appendChild(emptyDay);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayElement = document.createElement('div');
    dayElement.textContent = day;
    dayElement.style.cssText = `
      padding: 0.75rem;
      text-align: center;
      color: white;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.3s ease;
    `;
    
    // Check if this day has events
    const dayDate = new Date(currentYear, currentMonth, day);
    const hasEvent = mockData.events.some(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === dayDate.toDateString();
    });
    
    if (hasEvent) {
      dayElement.style.background = 'rgba(102, 126, 234, 0.3)';
      dayElement.style.border = '2px solid rgba(102, 126, 234, 0.8)';
      dayElement.title = 'Event on this day';
    }
    
    if (day === today.getDate()) {
      dayElement.style.background = 'rgba(0, 212, 170, 0.3)';
      dayElement.style.fontWeight = 'bold';
    }
    
    dayElement.addEventListener('mouseenter', () => {
      dayElement.style.background = 'rgba(255, 255, 255, 0.2)';
    });
    
    dayElement.addEventListener('mouseleave', () => {
      if (hasEvent) {
        dayElement.style.background = 'rgba(102, 126, 234, 0.3)';
      } else if (day === today.getDate()) {
        dayElement.style.background = 'rgba(0, 212, 170, 0.3)';
      } else {
        dayElement.style.background = '';
      }
    });
    
    calendarGrid.appendChild(dayElement);
  }
}

// Community Functions
function loadCommunity() {
  loadForums();
  loadLeaderboard();
  loadStudyGroups();
}

function loadForums() {
  const forumsList = document.getElementById('forumsList');
  if (!forumsList) return;
  
  forumsList.innerHTML = '';
  
  mockData.forums.forEach(forum => {
    const forumItem = document.createElement('div');
    forumItem.className = 'forum-item';
    forumItem.innerHTML = `
      <h4 class="forum-title">${forum.title}</h4>
      <p class="forum-description">${forum.description}</p>
      <div class="forum-stats">
        <span>${forum.posts} posts • ${forum.members} members</span>
        <span class="forum-activity">Active ${forum.recentActivity}</span>
      </div>
    `;
    
    forumItem.addEventListener('click', () => {
      showToast(`🚀 Opening ${forum.title}...`, 'info');
    });
    
    forumsList.appendChild(forumItem);
  });
}

function loadLeaderboard() {
  const leaderboard = document.getElementById('leaderboard');
  if (!leaderboard) return;
  
  // Create leaderboard data
  const users = [
    {name: "Fatima Al-Kuwari", xp: 6750, streak: 67, avatar: "👩‍💻"},
    {name: "Ahmed Al-Rashid", xp: 2350, streak: 23, avatar: "👨‍💻"},
    {name: "Sara Al-Mahmoud", xp: 4560, streak: 45, avatar: "👩‍🎓"},
    {name: "Omar Al-Thani", xp: 3200, streak: 35, avatar: "👨‍🔬"},
    {name: "Layla Al-Dosari", xp: 2800, streak: 28, avatar: "👩‍💼"}
  ];
  
  leaderboard.innerHTML = '';
  
  users.forEach((user, index) => {
    const item = document.createElement('div');
    item.className = 'leaderboard-item';
    
    let rankClass = '';
    if (index === 0) rankClass = 'gold';
    else if (index === 1) rankClass = 'silver';
    else if (index === 2) rankClass = 'bronze';
    
    item.innerHTML = `
      <div class="rank ${rankClass}">${index + 1}</div>
      <div class="user-info-leaderboard">
        <div class="user-name-leaderboard">${user.name}</div>
        <div class="user-stats">${user.xp} XP • ${user.streak} day streak</div>
      </div>
      <div class="rank-badge">${user.avatar}</div>
    `;
    
    leaderboard.appendChild(item);
  });
}

function loadStudyGroups() {
  const studyGroupsList = document.getElementById('studyGroupsList');
  if (!studyGroupsList || !mockData.studyGroups) return;
  
  studyGroupsList.innerHTML = '';
  
  mockData.studyGroups.forEach(group => {
    const groupItem = document.createElement('div');
    groupItem.className = 'study-group-item';
    groupItem.style.cssText = `
      padding: 1rem;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      margin-bottom: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
    `;
    
    groupItem.innerHTML = `
      <h4 style="color: white; margin-bottom: 0.5rem;">${group.name}</h4>
      <p style="color: rgba(255, 255, 255, 0.8); margin-bottom: 1rem;">${group.description}</p>
      <div style="display: flex; justify-content: space-between; color: rgba(255, 255, 255, 0.7); font-size: 0.9rem;">
        <span>${group.members}/${group.maxMembers} members</span>
        <span>${group.nextMeeting}</span>
      </div>
    `;
    
    groupItem.addEventListener('mouseenter', () => {
      groupItem.style.background = 'rgba(255, 255, 255, 0.15)';
    });
    
    groupItem.addEventListener('mouseleave', () => {
      groupItem.style.background = 'rgba(255, 255, 255, 0.1)';
    });
    
    groupItem.addEventListener('click', () => {
      showToast(`🚀 Joining ${group.name}...`, 'info');
    });
    
    studyGroupsList.appendChild(groupItem);
  });
}

// Profile Functions
function loadProfile() {
  loadBadgesShowcase();
  loadProgressChart();
  loadLearningTimeline();
}

function loadBadgesShowcase() {
  const badgesShowcase = document.getElementById('badgesShowcase');
  if (!badgesShowcase) return;
  
  badgesShowcase.innerHTML = '';
  
  // Show earned badges
  currentUser.badges.forEach(badgeName => {
    const badge = mockData.badges.find(b => b.name === badgeName);
    if (badge) {
      const badgeElement = createBadgeElement(badge, false);
      badgesShowcase.appendChild(badgeElement);
    }
  });
  
  // Show locked badges
  const lockedBadges = mockData.badges.filter(b => !currentUser.badges.includes(b.name));
  lockedBadges.slice(0, 6).forEach(badge => {
    const badgeElement = createBadgeElement(badge, true);
    badgesShowcase.appendChild(badgeElement);
  });
}

function createBadgeElement(badge, locked) {
  const badgeElement = document.createElement('div');
  badgeElement.className = `badge-item ${locked ? 'locked' : ''}`;
  
  badgeElement.innerHTML = `
    <div class="badge-icon">${locked ? '🔒' : badge.icon}</div>
    <div class="badge-name">${badge.name}</div>
    <div class="badge-rarity ${badge.rarity.toLowerCase()}">${locked ? 'Locked' : badge.rarity}</div>
  `;
  
  if (!locked) {
    badgeElement.addEventListener('click', () => {
      showToast(`🏆 ${badge.name}: ${badge.description}`, 'info');
    });
  }
  
  return badgeElement;
}

function loadProgressChart() {
  const canvas = document.getElementById('progressChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  if (charts.progress) {
    charts.progress.destroy();
  }
  
  charts.progress = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Courses Completed', 'In Progress', 'Not Started'],
      datasets: [{
        data: [currentUser.totalCoursesCompleted, currentUser.currentCourses.length, mockData.courses.length - currentUser.totalCoursesCompleted - currentUser.currentCourses.length],
        backgroundColor: [
          'rgba(0, 212, 170, 0.8)',
          'rgba(102, 126, 234, 0.8)',
          'rgba(255, 255, 255, 0.2)'
        ],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: 'white',
            usePointStyle: true,
            padding: 20
          }
        }
      }
    }
  });
}

function loadLearningTimeline() {
  const timeline = document.getElementById('learningTimeline');
  if (!timeline) return;
  
  timeline.innerHTML = '';
  
  currentUser.achievements.forEach((achievement, index) => {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.style.animationDelay = `${index * 0.1}s`;
    
    timelineItem.innerHTML = `
      <div class="timeline-date">${formatDate(achievement.date)}</div>
      <div class="timeline-content">
        <div class="timeline-title">${achievement.name}</div>
        <div class="timeline-description">${achievement.description}</div>
      </div>
      <div class="timeline-xp">+${achievement.xp} XP</div>
    `;
    
    timeline.appendChild(timelineItem);
  });
}

// Admin Functions
function loadAdmin() {
  if (currentUser.role !== 'admin') return;
  
  loadAnalyticsChart();
  updateAdminStats();
}

function loadAnalyticsChart() {
  const canvas = document.getElementById('analyticsChart');
  if (!canvas || typeof Chart === 'undefined') return;
  
  const ctx = canvas.getContext('2d');
  
  if (charts.analytics) {
    charts.analytics.destroy();
  }
  
  charts.analytics = new Chart(ctx, {
    type: 'line',
    data: {
      labels: mockData.analytics.engagementTrends.map(d => d.date),
      datasets: [{
        label: 'Daily Active Users',
        data: mockData.analytics.engagementTrends.map(d => d.users),
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4,
        fill: true
      }, {
        label: 'XP Earned',
        data: mockData.analytics.engagementTrends.map(d => d.xpEarned),
        borderColor: '#00d4aa',
        backgroundColor: 'rgba(0, 212, 170, 0.1)',
        tension: 0.4,
        fill: true,
        yAxisID: 'y1'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: 'white'
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'white'
          }
        },
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          },
          ticks: {
            color: 'white'
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          ticks: {
            color: 'white'
          },
          grid: {
            drawOnChartArea: false,
          },
        }
      }
    }
  });
}

function updateAdminStats() {
  // Stats are already in the HTML, could be updated dynamically here
  console.log('📊 Admin stats updated');
}

// Action Functions
function enrollCourse(courseId) {
  const course = mockData.courses.find(c => c.id === courseId);
  if (!course) return;
  
  showLoadingOverlay('Enrolling in course...');
  
  setTimeout(() => {
    if (!currentUser.currentCourses.includes(courseId)) {
      currentUser.currentCourses.push(courseId);
      course.enrolled++;
    }
    
    hideLoadingOverlay();
    showToast(`🎓 Successfully enrolled in ${course.title}!`, 'success');
    loadCourses();
    
    // Award XP for enrollment
    awardXP(50, 'Course Enrollment');
  }, 1000);
}

function continueCourse(courseId) {
  const course = mockData.courses.find(c => c.id === courseId);
  showToast(`📚 Continuing ${course.title}... Keep learning!`, 'info');
}

function viewCertificate(courseId) {
  const course = mockData.courses.find(c => c.id === courseId);
  showToast(`🏆 Opening certificate for ${course.title}`, 'success');
}

function registerForEvent(eventId) {
  const event = mockData.events.find(e => e.id === eventId);
  if (!event) return;
  
  showLoadingOverlay('Registering for event...');
  
  setTimeout(() => {
    if (event.registered < event.maxParticipants) {
      event.registered++;
      if (!currentUser.registeredEvents.includes(eventId)) {
        currentUser.registeredEvents.push(eventId);
      }
      
      hideLoadingOverlay();
      showToast(`🎉 Successfully registered for ${event.title}!`, 'success');
      loadEvents();
      
      // Award XP for registration
      awardXP(25, 'Event Registration');
    } else {
      hideLoadingOverlay();
      showToast('😞 Sorry, this event is full!', 'warning');
    }
  }, 1000);
}

function startDailyChallenge() {
  showLoadingOverlay('Loading daily challenge...');
  
  setTimeout(() => {
    hideLoadingOverlay();
    showToast('🎯 Daily challenge started! Good luck!', 'info');
    
    // Simulate challenge completion after 3 seconds
    setTimeout(() => {
      awardXP(25, 'Daily Challenge Completed');
      showToast('🏆 Challenge completed! Streak maintained!', 'success');
    }, 3000);
  }, 1000);
}

// Search Functions
function handleGlobalSearch(event) {
  const query = event.target.value.toLowerCase().trim();
  
  clearTimeout(searchTimeout);
  
  if (query.length < 2) {
    hideSearchResults();
    return;
  }
  
  searchTimeout = setTimeout(() => {
    performSearch(query);
  }, 300);
}

function performSearch(query) {
  const results = [];
  
  // Search courses
  mockData.courses.forEach(course => {
    if (course.title.toLowerCase().includes(query) || 
        course.description.toLowerCase().includes(query)) {
      results.push({
        type: 'course',
        title: course.title,
        description: 'Course',
        icon: course.image,
        action: () => {
          showPage('courses');
          hideSearchResults();
        }
      });
    }
  });
  
  // Search events
  mockData.events.forEach(event => {
    if (event.title.toLowerCase().includes(query) || 
        event.description.toLowerCase().includes(query)) {
      results.push({
        type: 'event',
        title: event.title,
        description: 'Event',
        icon: event.image,
        action: () => {
          showPage('events');
          hideSearchResults();
        }
      });
    }
  });
  
  // Search forums
  mockData.forums.forEach(forum => {
    if (forum.title.toLowerCase().includes(query) || 
        forum.description.toLowerCase().includes(query)) {
      results.push({
        type: 'forum',
        title: forum.title,
        description: 'Forum',
        icon: '💬',
        action: () => {
          showPage('community');
          hideSearchResults();
        }
      });
    }
  });
  
  displaySearchResults(results);
}

function displaySearchResults(results) {
  const searchResults = document.getElementById('searchResults');
  if (!searchResults) return;
  
  if (results.length === 0) {
    searchResults.innerHTML = '<div style="padding: 1rem; color: rgba(255,255,255,0.8);">No results found</div>';
  } else {
    searchResults.innerHTML = results.map(result => `
      <div class="search-result-item" style="padding: 0.75rem 1rem; cursor: pointer; transition: all 0.3s ease;" 
           onmouseenter="this.style.background='rgba(255,255,255,0.1)'"
           onmouseleave="this.style.background=''"
           onclick="(${result.action.toString()})()">
        <span style="margin-right: 0.75rem;">${result.icon}</span>
        <div>
          <div style="color: white; font-weight: 500;">${result.title}</div>
          <div style="color: rgba(255,255,255,0.7); font-size: 0.8rem;">${result.description}</div>
        </div>
      </div>
    `).join('');
  }
  
  searchResults.style.display = 'block';
}

function showSearchResults() {
  const searchResults = document.getElementById('searchResults');
  if (searchResults && searchResults.innerHTML.trim()) {
    searchResults.style.display = 'block';
  }
}

function hideSearchResults() {
  setTimeout(() => {
    const searchResults = document.getElementById('searchResults');
    if (searchResults) {
      searchResults.style.display = 'none';
    }
  }, 200);
}

// Filter and Sort Functions
function handleFilter(event) {
  const filterType = event.target.getAttribute('data-skill') || 
                    event.target.getAttribute('data-type') || 
                    event.target.getAttribute('data-filter');
  
  // Update active state
  const parentContainer = event.target.parentElement;
  parentContainer.querySelectorAll('.filter-tab, .filter-btn').forEach(btn => 
    btn.classList.remove('active'));
  event.target.classList.add('active');
  
  // Apply filter based on current page
  if (currentPage === 'courses') {
    filterCourses(filterType);
  } else if (currentPage === 'events') {
    filterEvents(filterType);
  } else if (currentPage === 'profile') {
    filterBadges(filterType);
  }
}

function filterCourses(skill) {
  const courseCards = document.querySelectorAll('.course-card');
  
  courseCards.forEach(card => {
    const courseTitle = card.querySelector('.course-title').textContent;
    const course = mockData.courses.find(c => c.title === courseTitle);
    
    if (skill === 'all' || (course && course.skills.includes(skill))) {
      card.style.display = 'block';
      card.style.animation = 'fadeIn 0.3s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

function filterEvents(type) {
  const eventCards = document.querySelectorAll('.event-card');
  
  eventCards.forEach(card => {
    const eventTitle = card.querySelector('.event-title').textContent;
    const event = mockData.events.find(e => e.title === eventTitle);
    
    if (type === 'all' || (event && event.type === type)) {
      card.style.display = 'block';
      card.style.animation = 'fadeIn 0.3s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

function filterBadges(filter) {
  const badgeItems = document.querySelectorAll('.badge-item');
  
  badgeItems.forEach(badge => {
    if (filter === 'all') {
      badge.style.display = 'flex';
    } else if (filter === 'earned' && !badge.classList.contains('locked')) {
      badge.style.display = 'flex';
    } else if (filter === 'locked' && badge.classList.contains('locked')) {
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  });
}

function handleCourseSort(event) {
  const sortBy = event.target.value;
  const coursesGrid = document.getElementById('coursesGrid');
  const courseCards = Array.from(coursesGrid.querySelectorAll('.course-card'));
  
  courseCards.sort((a, b) => {
    const titleA = a.querySelector('.course-title').textContent;
    const titleB = b.querySelector('.course-title').textContent;
    const courseA = mockData.courses.find(c => c.title === titleA);
    const courseB = mockData.courses.find(c => c.title === titleB);
    
    switch(sortBy) {
      case 'popularity':
        return courseB.enrolled - courseA.enrolled;
      case 'xp':
        return courseB.xpReward - courseA.xpReward;
      case 'rating':
        return courseB.rating - courseA.rating;
      case 'difficulty':
        const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
        return difficultyOrder[courseA.difficulty] - difficultyOrder[courseB.difficulty];
      default:
        return 0;
    }
  });
  
  // Re-append sorted cards
  courseCards.forEach(card => coursesGrid.appendChild(card));
}

function handleViewToggle(event) {
  const view = event.target.getAttribute('data-view');
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  const coursesGrid = document.getElementById('coursesGrid');
  
  toggleBtns.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  if (view === 'list') {
    coursesGrid.style.gridTemplateColumns = '1fr';
  } else {
    coursesGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(350px, 1fr))';
  }
}

// XP and Gamification
function awardXP(amount, reason) {
  const oldXP = currentUser.xp;
  currentUser.xp += amount;
  
  // Check for level up
  if (currentUser.xp >= currentUser.nextLevelXp) {
    levelUp();
  }
  
  // Update UI
  updateElement('userXP', `${currentUser.xp} XP`);
  updateElement('currentXP', currentUser.xp);
  updateXPProgress();
  
  // Show XP animation
  animateXPGain(amount, reason);
  
  // Add to recent activity
  currentUser.recentActivity.unshift({
    type: 'xp_earned',
    description: reason,
    date: new Date().toISOString(),
    xp: amount
  });
  
  // Keep only last 10 activities
  currentUser.recentActivity = currentUser.recentActivity.slice(0, 10);
}

function levelUp() {
  const oldLevel = currentUser.level;
  currentUser.level++;
  currentUser.nextLevelXp = currentUser.level * 500; // Simple level progression
  
  updateElement('userLevel', currentUser.level);
  updateElement('navUserLevel', currentUser.level);
  updateElement('nextLevelXP', currentUser.nextLevelXp);
  updateElement('nextLevel', currentUser.level + 1);
  
  // Show level up animation
  showLevelUpAnimation(oldLevel, currentUser.level);
  
  // Award level up XP bonus
  showToast(`🎉 Level Up! You are now level ${currentUser.level}!`, 'success');
}

function animateXPGain(amount, reason) {
  // Create floating XP text
  const xpText = document.createElement('div');
  xpText.textContent = `+${amount} XP`;
  xpText.style.cssText = `
    position: fixed;
    top: 150px;
    right: 200px;
    color: #00d4aa;
    font-weight: bold;
    font-size: 1.2rem;
    z-index: 3000;
    pointer-events: none;
    animation: xpFloat 2s ease-out forwards;
  `;
  
  // Add floating animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes xpFloat {
      0% { opacity: 1; transform: translateY(0); }
      100% { opacity: 0; transform: translateY(-50px) scale(1.2); }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(xpText);
  
  setTimeout(() => {
    document.body.removeChild(xpText);
    document.head.removeChild(style);
  }, 2000);
}

function showLevelUpAnimation(oldLevel, newLevel) {
  // Create level up overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 4000;
    animation: levelUpFade 0.5s ease;
  `;
  
  overlay.innerHTML = `
    <div style="text-align: center; color: white;">
      <div style="font-size: 4rem; margin-bottom: 1rem; animation: levelUpBounce 1s ease;">🎉</div>
      <h2 style="font-size: 2.5rem; margin-bottom: 0.5rem; background: linear-gradient(135deg, #667eea, #764ba2); 
                 -webkit-background-clip: text; -webkit-text-fill-color: transparent;">LEVEL UP!</h2>
      <p style="font-size: 1.5rem; margin-bottom: 2rem;">Level ${oldLevel} → Level ${newLevel}</p>
      <button onclick="this.parentElement.parentElement.remove()" 
              style="padding: 1rem 2rem; background: linear-gradient(135deg, #00d4aa, #667eea); 
                     border: none; border-radius: 12px; color: white; font-size: 1.1rem; cursor: pointer;">
        Continue
      </button>
    </div>
  `;
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes levelUpFade {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes levelUpBounce {
      0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
      40% { transform: translateY(-30px); }
      60% { transform: translateY(-15px); }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(overlay);
  
  setTimeout(() => {
    if (overlay.parentElement) {
      document.body.removeChild(overlay);
      document.head.removeChild(style);
    }
  }, 5000);
}

// Notifications
function updateNotifications() {
  const notificationsList = document.getElementById('notificationsList');
  const notificationBadge = document.getElementById('notificationBadge');
  
  if (!currentUser.notifications) return;
  
  const unreadCount = currentUser.notifications.filter(n => !n.read).length;
  
  if (notificationBadge) {
    notificationBadge.textContent = unreadCount;
    notificationBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
  }
  
  if (notificationsList) {
    notificationsList.innerHTML = currentUser.notifications.map(notification => `
      <div class="notification-item ${notification.read ? 'read' : 'unread'}" 
           style="padding: 1rem; border-bottom: 1px solid rgba(255,255,255,0.1); cursor: pointer;"
           onclick="markNotificationAsRead(${notification.id})">
        <h4 style="color: white; margin-bottom: 0.5rem;">${notification.title}</h4>
        <p style="color: rgba(255,255,255,0.8); margin-bottom: 0.5rem;">${notification.message}</p>
        <small style="color: rgba(255,255,255,0.6);">${notification.time}</small>
      </div>
    `).join('');
  }
}

function toggleNotifications() {
  const panel = document.getElementById('notificationsPanel');
  if (panel) {
    panel.classList.toggle('hidden');
  }
}

function markNotificationAsRead(notificationId) {
  const notification = currentUser.notifications.find(n => n.id === notificationId);
  if (notification) {
    notification.read = true;
    updateNotifications();
  }
}

// Modal Functions
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
  }
}

function addCourse() {
  showToast('✅ New course added successfully!', 'success');
  hideModal('addCourseModal');
}

function addEvent() {
  showToast('🎉 New event created successfully!', 'success');
  hideModal('addEventModal');
}

// Community Action Functions
function findMentor() {
  showToast('🔍 Searching for available mentors...', 'info');
}

function becomeMentor() {
  showToast('📚 Thank you for offering to mentor!', 'success');
}

function createStudyGroup() {
  showToast('👥 Study group creation form opened!', 'info');
}

// Utility Functions
function showToast(message, type = 'info', duration = 4000) {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: '💡'
  };
  
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">${icons[type]}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close" onclick="this.parentElement.parentElement.remove()">✕</button>
    </div>
  `;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    if (toast.parentElement) {
      toast.remove();
    }
  }, duration);
}

function showLoadingOverlay(message = 'Loading...') {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) {
    overlay.classList.remove('hidden');
    const loadingText = overlay.querySelector('p');
    if (loadingText) {
      loadingText.textContent = message;
    }
  }
}

function hideLoadingOverlay() {
  const overlay = document.getElementById('loadingOverlay');
  if (overlay) {
    overlay.classList.add('hidden');
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMinutes = Math.floor((now - date) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return `${Math.floor(diffInMinutes / 1440)}d ago`;
}

function playWelcomeAnimation() {
  // Create confetti effect
  createConfetti();
  
  // Animate dashboard cards
  setTimeout(() => {
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px) scale(0.8)';
      
      setTimeout(() => {
        card.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, index * 100);
    });
  }, 500);
}

function createConfetti() {
  const colors = ['#667eea', '#764ba2', '#00d4aa', '#f093fb', '#f5576c'];
  
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      top: -10px;
      z-index: 5000;
      border-radius: 50%;
      animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
      if (confetti.parentElement) {
        confetti.remove();
      }
    }, 5000);
  }
  
  // Add confetti animation
  if (!document.querySelector('#confettiStyle')) {
    const style = document.createElement('style');
    style.id = 'confettiStyle';
    style.textContent = `
      @keyframes confettiFall {
        to {
          transform: translateY(100vh) rotate(720deg);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

function animateWelcome() {
  const welcomeCard = document.querySelector('.welcome-card');
  if (welcomeCard) {
    welcomeCard.style.transform = 'scale(1.05)';
    setTimeout(() => {
      welcomeCard.style.transition = 'transform 0.3s ease';
      welcomeCard.style.transform = 'scale(1)';
    }, 200);
  }
}

// Global function declarations for onclick handlers
window.fillDemoCredentials = fillDemoCredentials;
window.logout = logout;
window.showPage = showPage;
window.enrollCourse = enrollCourse;
window.continueCourse = continueCourse;
window.viewCertificate = viewCertificate;
window.registerForEvent = registerForEvent;
window.startDailyChallenge = startDailyChallenge;
window.showModal = showModal;
window.hideModal = hideModal;
window.addCourse = addCourse;
window.addEvent = addEvent;
window.toggleNotifications = toggleNotifications;
window.markNotificationAsRead = markNotificationAsRead;
window.findMentor = findMentor;
window.becomeMentor = becomeMentor;
window.createStudyGroup = createStudyGroup;

console.log('🚀 ACMP Club App Ready!');