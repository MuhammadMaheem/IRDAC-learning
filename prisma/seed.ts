import { PrismaClient, UserRole, CourseType, CourseCategory, AdvisorySector, ActivityType, LearningProgressType } from "@prisma/client";
import { hash } from "bcryptjs";

const db = new PrismaClient();

async function ensureCourse(data: {
  title: string;
  instructorName: string;
  durationLabel: string;
  durationHours: number;
  durationMinutes: number;
  description: string;
  image: string;
  courseType: CourseType;
  category: CourseCategory;
  published: boolean;
  createdById: string;
}) {
  const existing = await db.course.findFirst({
    where: {
      title: data.title,
      instructorName: data.instructorName,
      courseType: data.courseType,
      category: data.category,
    },
  });

  if (existing) {
    return db.course.update({ where: { id: existing.id }, data });
  }

  return db.course.create({ data });
}

async function ensureWebinar(data: {
  title: string;
  date: string;
  part: string;
  duration: string;
  thumbnail: string;
  comments: string;
}, index: number) {
  const existing = await db.webinar.findMany({
    where: {
      title: data.title,
      date: data.date,
      part: data.part,
      duration: data.duration,
      comments: data.comments,
    },
    orderBy: { createdAt: "asc" },
  });

  if (existing[index]) {
    return db.webinar.update({ where: { id: existing[index].id }, data });
  }

  return db.webinar.create({ data });
}

async function ensureLearningGuide(data: { title: string; description: string; buttonLabel: string }, index: number) {
  const existing = await db.learningGuide.findMany({
    where: {
      title: data.title,
      description: data.description,
      buttonLabel: data.buttonLabel,
    },
    orderBy: { createdAt: "asc" },
  });

  if (existing[index]) {
    return db.learningGuide.update({ where: { id: existing[index].id }, data });
  }

  return db.learningGuide.create({ data });
}

async function main() {
  console.log("Seeding database...");

  // ─── Admin User ──────────────────────────────────────────
  const adminHash = await hash("Admin123!", 12);
  const admin = await db.user.upsert({
    where: { email: "admin@irdac.org" },
    update: {},
    create: {
      name: "IRDAC Admin",
      email: "admin@irdac.org",
      passwordHash: adminHash,
      role: UserRole.admin,
    },
  });
  console.log(`Admin user: ${admin.email}`);

  // ─── Sample Users ────────────────────────────────────────
  const userHash = await hash("Password1!", 12);
  const sampleUsers = [
    { name: "Alice Mokoena", email: "alice@example.com", role: UserRole.member },
    { name: "Bob Nkosi", email: "bob@example.com", role: UserRole.member },
    { name: "Carol Dlamini", email: "carol@example.com", role: UserRole.viewer },
    { name: "David Mthembu", email: "david@example.com", role: UserRole.member },
    { name: "Eva Govender", email: "eva@example.com", role: UserRole.viewer },
    { name: "Frank Molefe", email: "frank@example.com", role: UserRole.member },
  ];

  for (const u of sampleUsers) {
    await db.user.upsert({
      where: { email: u.email },
      update: {},
      create: { ...u, passwordHash: userHash },
    });
  }
  console.log(`Created ${sampleUsers.length} sample users`);

  // ─── Courses (DEFAULT_PUBLISHED_COURSES) ─────────────────
  const courses = [
    { title: "Course Title", instructorName: "Instructor Name", durationLabel: "30 mins", durationHours: 0, durationMinutes: 30, description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt", image: "/images/course 1.jpg", courseType: CourseType.course, category: CourseCategory.insurance, published: true },
    { title: "Course Title", instructorName: "Instructor Name", durationLabel: "30 mins", durationHours: 0, durationMinutes: 30, description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt", image: "/images/course 2.jpg", courseType: CourseType.webinar, category: CourseCategory.finance, published: true },
    { title: "Course Title", instructorName: "Instructor Name", durationLabel: "30 mins", durationHours: 0, durationMinutes: 30, description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt", image: "/images/course 2.jpg", courseType: CourseType.course, category: CourseCategory.policy, published: true },
  ];

  for (const c of courses) {
    await ensureCourse({ ...c, createdById: admin.id });
  }
  console.log(`Created ${courses.length} courses`);

  // ─── Course Modules (COURSE_MODULES_PREVIEW) ─────────────
  const firstCourse = await db.course.findFirst({ orderBy: { createdAt: "asc" } });
  if (firstCourse) {
    const modules = [
      { courseId: firstCourse.id, image: "/images/course 1.jpg", date: "14 June 2023", duration: "30 mins", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt", sortOrder: 0 },
      { courseId: firstCourse.id, image: "/images/course 2.jpg", date: "21 April 2024", duration: "30 mins", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt", sortOrder: 1 },
      { courseId: firstCourse.id, image: "/images/course 2.jpg", date: "21 April 2024", duration: "30 mins", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt", sortOrder: 2 },
    ];
    for (const m of modules) {
      const existingModule = await db.courseModule.findFirst({
        where: { courseId: m.courseId, sortOrder: m.sortOrder },
      });

      if (existingModule) {
        await db.courseModule.update({ where: { id: existingModule.id }, data: m });
      } else {
        await db.courseModule.create({ data: m });
      }
    }
    console.log(`Created ${modules.length} course modules`);
  }

  // ─── Webinars (UPCOMING_WEBINARS + catalog) ──────────────
  const webinars = Array.from({ length: 16 }, (_, i) => ({
    title: "Webinar Title",
    date: "21 April 2024",
    part: "Part 1",
    duration: "Duration: 60 min",
    thumbnail: "/images/course 2.jpg",
    comments: i < 12 ? "Comment (06)" : "Comment (05)",
  }));

  for (const [index, w] of webinars.entries()) {
    await ensureWebinar(w, index);
  }
  console.log(`Created ${webinars.length} webinars`);

  // ─── Learning Guides ─────────────────────────────────────
  const guides = [
    { title: "Guide Title", description: "Quick description of the guides goes here", buttonLabel: "Download" },
    { title: "Guide Title", description: "Quick description of the guides goes here", buttonLabel: "Download" },
    { title: "Guide Title", description: "Quick description of the guides goes here", buttonLabel: "Download" },
    { title: "Guide Title", description: "Quick description of the guides goes here", buttonLabel: "Download" },
  ];

  for (const [index, g] of guides.entries()) {
    await ensureLearningGuide(g, index);
  }
  console.log(`Created ${guides.length} learning guides`);

  // ─── Research Papers ─────────────────────────────────────
  const DESCRIPTION = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt";
  for (let i = 1; i <= 9; i++) {
    const policyNumber = String(i).padStart(3, "0");
    const data = {
      title: "Lorem ipsum dolor",
      policyInsight: `Policy insight ${policyNumber}`,
      date: i % 2 === 1 ? "14 June 2023" : "21 April 2024",
      comments: "Comment (06)",
      description: DESCRIPTION,
      published: true,
      authorId: admin.id,
    };

    const existing = await db.researchPaper.findFirst({ where: { policyInsight: data.policyInsight } });
    if (existing) {
      await db.researchPaper.update({ where: { id: existing.id }, data });
    } else {
      await db.researchPaper.create({ data });
    }
  }
  console.log("Created 9 research papers");

  // ─── Case Studies ────────────────────────────────────────
  const caseStudyImages = [
    "/images/business-brainstorming-graph-chart-report-data-concept.jpg",
    "/images/aerial-view-business-data-analysis-graph.jpg",
    "/images/Image.png",
    "/images/library-handsome-african-male-student-with-laptop-books-working-high-school-university-library-shallow-depth-field.jpg",
    "/images/course 2.jpg",
    "/images/course 1.jpg",
    "/images/business-brainstorming-graph-chart-report-data-concept.jpg",
    "/images/aerial-view-business-data-analysis-graph.jpg",
    "/images/Image.png",
    "/images/library-handsome-african-male-student-with-laptop-books-working-high-school-university-library-shallow-depth-field.jpg",
  ];
  const sectors: AdvisorySector[] = [
    AdvisorySector.Financial, AdvisorySector.Financial,
    AdvisorySector.Healthcare, AdvisorySector.Healthcare,
    AdvisorySector.Technology, AdvisorySector.Technology,
    AdvisorySector.Manufacturing, AdvisorySector.Manufacturing,
    AdvisorySector.Financial, AdvisorySector.Healthcare,
  ];

  for (let i = 0; i < 10; i++) {
    const data = {
      title: "Case Study Title",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
      sector: sectors[i],
      image: caseStudyImages[i],
    };
    const existing = await db.caseStudy.findFirst({ where: { sector: data.sector, image: data.image } });
    if (existing) {
      await db.caseStudy.update({ where: { id: existing.id }, data });
    } else {
      await db.caseStudy.create({ data });
    }
  }
  console.log("Created 10 case studies");

  // ─── User Activities (linked to admin) ───────────────────
  const activities: { type: ActivityType; label: string; title: string; iconPath: string }[] = [
    { type: ActivityType.viewed, label: "Recently Viewed", title: "Policy Insight No. 01/2026", iconPath: "/Icons/clock 1.svg" },
    { type: ActivityType.downloaded, label: "Downloaded", title: "Sustainable Tourism", iconPath: "/Icons/download 1.svg" },
    { type: ActivityType.enrolled, label: "Enrolled", title: "Workforce Skills Course", iconPath: "/Icons/add-user 1.svg" },
    { type: ActivityType.saved, label: "Saved", title: "Tourism levy Study", iconPath: "/Icons/save-instagram 1.svg" },
  ];

  for (const a of activities) {
    const existing = await db.userActivity.findFirst({
      where: { userId: admin.id, type: a.type, title: a.title },
    });
    if (existing) {
      await db.userActivity.update({ where: { id: existing.id }, data: { ...a, userId: admin.id } });
    } else {
      await db.userActivity.create({ data: { ...a, userId: admin.id } });
    }
  }
  console.log(`Created ${activities.length} user activities`);

  // ─── User Learning Progress (linked to admin) ────────────
  const learningProgress: { type: LearningProgressType; label: string; title: string; progress?: number; iconPath?: string }[] = [
    { type: LearningProgressType.course, label: "Current Course:", title: "Workforce skills Course", progress: 50 },
    { type: LearningProgressType.webinar, label: "Upcoming Webinar:", title: "Tourism Financing Strategies", iconPath: "/Icons/check-in 1.svg" },
    { type: LearningProgressType.completed, label: "Completed:", title: "Stakeholder Engagement Training", iconPath: "/Icons/verified 1.svg" },
  ];

  for (const lp of learningProgress) {
    const existing = await db.userLearningProgress.findFirst({
      where: { userId: admin.id, type: lp.type, title: lp.title },
    });
    if (existing) {
      await db.userLearningProgress.update({ where: { id: existing.id }, data: { ...lp, userId: admin.id } });
    } else {
      await db.userLearningProgress.create({ data: { ...lp, userId: admin.id } });
    }
  }
  console.log(`Created ${learningProgress.length} learning progress items`);

  // ─── Announcements ───────────────────────────────────────
  const announcements = [
    { type: "New Course", content: "Designing planning 101" },
    { type: "Webinar Reminder", content: "April 28- tourism Financing Strategies" },
  ];

  for (const a of announcements) {
    const existing = await db.announcement.findFirst({ where: { type: a.type, content: a.content } });
    if (existing) {
      await db.announcement.update({ where: { id: existing.id }, data: a });
    } else {
      await db.announcement.create({ data: a });
    }
  }
  console.log(`Created ${announcements.length} announcements`);

  // ─── Board Members ───────────────────────────────────────
  const boardMembers = [
    { name: "STEVE BIKO", role: "Board Chair", description: "Provides strategic direction and governance oversight for long-term institutional impact." },
    { name: "STEVE BIKO", role: "Policy Advisor", description: "Brings deep experience in tourism policy, partnerships, and cross-sector alignment." },
    { name: "STEVE BIKO", role: "Learning Strategist", description: "Guides program quality, curriculum relevance, and implementation effectiveness." },
    { name: "STEVE BIKO", role: "Impact Specialist", description: "Supports evidence frameworks and measurable outcomes across projects and programs." },
    { name: "STEVE BIKO", role: "Industry Expert", description: "Contributes practical insight from private sector operations and workforce systems." },
    { name: "STEVE BIKO", role: "Research Fellow", description: "Strengthens analytical rigor through independent review and technical peer input." },
  ];

  for (const bm of boardMembers) {
    const existing = await db.boardMember.findFirst({ where: { role: bm.role } });
    if (existing) {
      await db.boardMember.update({ where: { id: existing.id }, data: bm });
    } else {
      await db.boardMember.create({ data: bm });
    }
  }
  console.log(`Created ${boardMembers.length} board members`);

  console.log("\nSeeding complete!");
  console.log("Admin login: admin@irdac.org / Admin123!");
  console.log("Sample user login: alice@example.com / Password1!");
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
