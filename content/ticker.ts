import { TickerItem } from '@/components/animations/TickerScroll';

export const tickerData: {
  updates: TickerItem[];
  sponsors: TickerItem[];
  events: TickerItem[];
} = {
  updates: [
    {
      id: "update-1",
      content: "🚀 New AI/ML Workshop Series Starting Next Week!",
      type: "event",
      priority: "high"
    },
    {
      id: "update-2",
      content: "🎉 Congratulations to our team for winning the Hackathon!",
      type: "achievement",
      priority: "high"
    },
    {
      id: "update-3",
      content: "💼 Microsoft Partnership Announcement Coming Soon",
      type: "sponsor",
      priority: "medium"
    },
    {
      id: "update-4",
      content: "📚 Research Paper Publication in IEEE Conference",
      type: "achievement",
      priority: "medium"
    },
    {
      id: "update-5",
      content: "🎨 Creative Team Recruitment Open - Apply Now!",
      type: "update",
      priority: "medium"
    },
    {
      id: "update-6",
      content: "🔬 AR/VR Lab Equipment Upgrade Complete",
      type: "update",
      priority: "low"
    },
    {
      id: "update-7",
      content: "🌐 Website Redesign Launch - Welcome to the Future!",
      type: "achievement",
      priority: "medium"
    },
    {
      id: "update-8",
      content: "📅 Annual Tech Fest Registration Opens",
      type: "event",
      priority: "high"
    }
  ],
  sponsors: [
    {
      id: "sponsor-1",
      content: "Microsoft Azure Cloud Credits Available",
      type: "sponsor",
      priority: "medium"
    },
    {
      id: "sponsor-2",
      content: "Google Cloud Platform Partnership",
      type: "sponsor",
      priority: "high"
    },
    {
      id: "sponsor-3",
      content: "NVIDIA GPU Access for AI Projects",
      type: "sponsor",
      priority: "high"
    },
    {
      id: "sponsor-4",
      content: "Amazon AWS Student Credits",
      type: "sponsor",
      priority: "medium"
    }
  ],
  events: [
    {
      id: "event-1",
      content: "🔥 AI/ML Bootcamp - Register Now!",
      type: "event",
      priority: "high"
    },
    {
      id: "event-2",
      content: "🎯 Web Development Workshop Series",
      type: "event",
      priority: "medium"
    },
    {
      id: "event-3",
      content: "🥽 AR/VR Experience Day",
      type: "event",
      priority: "medium"
    },
    {
      id: "event-4",
      content: "📊 Data Science Competition",
      type: "event",
      priority: "high"
    }
  ]
};
