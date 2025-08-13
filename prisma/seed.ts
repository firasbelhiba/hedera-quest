import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create initial admin user
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@hederaafricahacks.com' },
    update: {},
    create: {
      id: 'admin-1',
      email: 'admin@hederaafricahacks.com',
      username: 'admin',
      passwordHash: '$2b$10$rOcGpJZXU3Hf1YcM8NGjDeK3i3TxjXkgXbKc.XLg3G4WKvtNF3VfC', // password: admin123
      firstName: 'Admin',
      lastName: 'User',
      role: 'SUPER_ADMIN',
    },
  })

  console.log('✅ Created admin user:', admin.email)

  // Create sample quests
  const quests = [
    {
      id: 'quest-1',
      title: 'Complete Your Profile',
      description: 'Fill out all profile information including social media handles and bio.',
      instructions: 'Navigate to your profile page and complete all fields including your bio, social media handles, and avatar.',
      category: 'REGISTRATION' as const,
      pointValue: 100,
      difficulty: 1,
      submissionType: 'MANUAL_VALIDATION' as const,
      badgeName: 'Profile Complete',
      badgeDescription: 'Successfully completed profile setup',
      badgeImageFile: 'verified-badge.png',
      badgeRarity: 'COMMON' as const,
      isActive: true,
    },
    {
      id: 'quest-2',
      title: 'Join Community Discord',
      description: 'Join our Discord server and introduce yourself in the #introductions channel.',
      instructions: 'Click the Discord invite link and post a message introducing yourself to the community.',
      category: 'COMMUNITY' as const,
      pointValue: 250,
      difficulty: 1,
      submissionType: 'URL' as const,
      badgeName: 'Community Member',
      badgeDescription: 'Joined the community and introduced yourself',
      badgeImageFile: 'verified-badge.png',
      badgeRarity: 'UNCOMMON' as const,
      isActive: true,
    },
    {
      id: 'quest-3',
      title: 'Share on Social Media',
      description: 'Share your participation in the hackathon on Twitter or LinkedIn.',
      instructions: 'Create a post about joining the Hedera Africa Hacks and tag us. Include #HederaAfricaHacks in your post.',
      category: 'SOCIAL_MEDIA' as const,
      pointValue: 500,
      difficulty: 2,
      submissionType: 'URL' as const,
      badgeName: 'Social Butterfly',
      badgeDescription: 'Shared participation on social media',
      badgeImageFile: 'verified-badge.png',
      badgeRarity: 'RARE' as const,
      isActive: true,
    },
    {
      id: 'quest-4',
      title: 'Identity Verification with D-ID',
      description: 'Complete identity verification using D-ID to ensure secure participation.',
      instructions: 'Use the D-ID verification system to verify your identity for enhanced security.',
      category: 'IDENTITY_VERIFICATION' as const,
      pointValue: 3000,
      difficulty: 3,
      submissionType: 'MANUAL_VALIDATION' as const,
      badgeName: 'Verified Identity',
      badgeDescription: 'Successfully completed identity verification',
      badgeImageFile: 'verified-badge.png',
      badgeRarity: 'LEGENDARY' as const,
      isActive: false,
      startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    },
    {
      id: 'quest-5',
      title: 'Download Hedera Wallet',
      description: 'Download and set up the official Hedera wallet for Web3 interactions.',
      instructions: 'Download the Hedera wallet app from the official store and complete the setup process.',
      category: 'REGISTRATION' as const,
      pointValue: 200,
      difficulty: 1,
      submissionType: 'MANUAL_VALIDATION' as const,
      badgeName: 'Wallet Ready',
      badgeDescription: 'Set up Hedera wallet successfully',
      badgeImageFile: 'verified-badge.png',
      badgeRarity: 'UNCOMMON' as const,
      isActive: false,
      startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    },
  ]

  for (const questData of quests) {
    const quest = await prisma.quest.upsert({
      where: { id: questData.id },
      update: {},
      create: questData,
    })
    console.log('✅ Created quest:', quest.title)
  }

  // Create sample events
  const events = [
    {
      id: 'event-1',
      title: 'Hackathon Kickoff Workshop',
      description: 'Introduction to Hedera development and hackathon overview',
      longDescription: 'Join us for the official kickoff of Hedera Africa Hacks! Learn about the Hedera network, available tools, and get your questions answered.',
      location: 'Virtual - Zoom',
      startTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
      endTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // 4 hours from now
      category: 'WORKSHOP' as const,
      maxAttendees: 100,
      requirements: ['Laptop or computer', 'Stable internet connection'],
      agenda: [
        { time: '14:00', title: 'Welcome & Introductions' },
        { time: '14:30', title: 'Hedera Network Overview' },
        { time: '15:30', title: 'Development Tools & Resources' },
        { time: '16:30', title: 'Q&A Session' },
      ],
      createdBy: admin.id,
    },
    {
      id: 'event-2',
      title: 'Mentor Office Hours',
      description: 'Get help with your project from experienced mentors',
      longDescription: 'One-on-one sessions with industry experts and experienced Hedera developers. Come with your questions and challenges!',
      location: 'Virtual - Discord',
      startTime: new Date(Date.now() + 26 * 60 * 60 * 1000), // Tomorrow + 2 hours
      endTime: new Date(Date.now() + 28 * 60 * 60 * 1000), // Tomorrow + 4 hours
      category: 'MENTORING' as const,
      maxAttendees: 20,
      requirements: ['Have a specific question or project challenge'],
      agenda: [
        { time: '10:00', title: 'Check-in & Queue Management' },
        { time: '10:15', title: '1:1 Mentoring Sessions (15 min each)' },
        { time: '11:45', title: 'Group Discussion & Wrap-up' },
      ],
      createdBy: admin.id,
    },
    {
      id: 'event-3',
      title: 'Project Showcase & Demo Day',
      description: 'Present your projects to judges and the community',
      longDescription: 'The culmination of the hackathon! Present your innovative Hedera-based projects to our panel of judges and the community.',
      location: 'Virtual - YouTube Live',
      startTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      endTime: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000), // +4 hours
      category: 'PRESENTATION' as const,
      maxAttendees: 500,
      requirements: ['Completed project', 'Demo video (max 5 minutes)', 'Pitch deck'],
      agenda: [
        { time: '18:00', title: 'Opening Ceremony' },
        { time: '18:30', title: 'Project Presentations (5 min each)' },
        { time: '20:30', title: 'Judging & Deliberation' },
        { time: '21:30', title: 'Awards Ceremony' },
      ],
      createdBy: admin.id,
    },
  ]

  for (const eventData of events) {
    const event = await prisma.event.upsert({
      where: { id: eventData.id },
      update: {},
      create: eventData,
    })
    console.log('✅ Created event:', event.title)
  }

  // Create sample users
  const users = [
    {
      id: 'user-1',
      email: 'alice@example.com',
      username: 'alice_dev',
      passwordHash: '$2b$10$rOcGpJZXU3Hf1YcM8NGjDeK3i3TxjXkgXbKc.XLg3G4WKvtNF3VfC', // password: user123
      firstName: 'Alice',
      lastName: 'Johnson',
      totalPoints: 5200,
      bio: 'Full-stack developer passionate about Web3 and blockchain technology.',
      twitterHandle: '@alice_dev',
      githubHandle: 'alice-dev',
    },
    {
      id: 'user-2',
      email: 'bob@example.com',
      username: 'bob_builder',
      passwordHash: '$2b$10$rOcGpJZXU3Hf1YcM8NGjDeK3i3TxjXkgXbKc.XLg3G4WKvtNF3VfC',
      firstName: 'Bob',
      lastName: 'Smith',
      totalPoints: 4800,
      bio: 'Smart contract developer and DeFi enthusiast.',
      githubHandle: 'bob-smith',
      linkedinHandle: 'bobsmith-dev',
    },
    {
      id: 'user-3',
      email: 'charlie@example.com',
      username: 'charlie_web3',
      passwordHash: '$2b$10$rOcGpJZXU3Hf1YcM8NGjDeK3i3TxjXkgXbKc.XLg3G4WKvtNF3VfC',
      firstName: 'Charlie',
      lastName: 'Brown',
      totalPoints: 4200,
      bio: 'UI/UX designer exploring the intersection of design and blockchain.',
      twitterHandle: '@charlie_web3',
    },
  ]

  for (const userData of users) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: userData,
    })
    console.log('✅ Created user:', user.email)
  }

  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })