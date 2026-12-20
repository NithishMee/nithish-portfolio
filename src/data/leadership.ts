import { LeadershipItem } from '../types';

export const leadershipData: LeadershipItem[] = [
  {
    id: 'student-placement-coordinator',
    role: 'Student Placement Coordinator (CSE)',
    organization: 'Kongu Engineering College',
    badge: 'Placement Cell',
    description:
      'Serve as the primary liaison between Computer Science students, the placement cell, and visiting recruiters to ensure smooth campus drives and placement readiness.',
    highlights: [
      'Coordinate scheduling, communication, and logistics between students, faculty coordinators, and corporate recruiting teams.',
      'Share timely drive updates, eligibility details, and preparation guidelines to keep peers informed and ready.',
      'Support fellow students during pre-placement talks, assessments, and interview rounds.'
    ],
    icon: 'briefcase'
  },
  {
    id: 'uhv-cell-representative',
    role: 'Student Representative – UHV Cell',
    organization: 'Kongu Engineering College',
    badge: 'UHV Cell',
    description:
      'Represent students in the Universal Human Values (UHV) Cell, fostering peer engagement, ethical awareness, and collaborative campus dialogue.',
    highlights: [
      'Voice student perspectives and feedback to faculty coordinators within the Universal Human Values Cell.',
      'Assist in communicating cell initiatives and encouraging active student participation.',
      'Promote values-driven teamwork, respect, and open communication among classmates.'
    ],
    icon: 'users'
  }
];
