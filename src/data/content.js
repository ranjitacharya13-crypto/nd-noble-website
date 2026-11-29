import { approachSteps, imageSizes, news, photos } from './site.js';

export const ORGANIZATION = {
  name: 'ND Noble',
  legalStyle: 'ND—NOBLE',
  alternateNames: ['ND—NOBLE', 'NDNoble'],
  url: 'https://ndnoble.com/',
  description:
    'ND Noble offers corporate training, soft skills, communication, employability, faculty development and outbound training in Coimbatore for individuals and organizations.',
  email: 'mail.nelsondcruz@gmail.com',
  telephone: '+91 97511 33577',
  address: {
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  founder: {
    name: 'Nelson Dcruz',
    linkedIn: 'https://www.linkedin.com/in/nelson-dcruz-3857772b',
  },
  social: {
    instagram: 'https://www.instagram.com/nd_noble',
    youtube: 'https://youtube.com/@nd-noble5',
  },
};

export const HOME_SEO = {
  title: 'ND Noble | Corporate Training & Professional Development in Coimbatore',
  description: ORGANIZATION.description,
  url: ORGANIZATION.url,
  image: `${ORGANIZATION.url}images/WhatsApp%20Image%202026-11-25%20at%201.15.43%20PM.jpeg`,
  imageAlt: 'ND Noble professional training session',
  imageWidth: 1600,
  imageHeight: 1200,
};

export const IMAGE_SIZES = {
  ...imageSizes,
  deltafy: { width: 588, height: 213 },
  bodhi: { width: 150, height: 150 },
  empowerIndiaHr: { width: 1536, height: 1024 },
  grammarBox: { width: 717, height: 292 },
  secforgtek: { width: 422, height: 289 },
};

const programmeImage = {
  'life-skill-training': { src: photos.workshop, alt: 'ND-NOBLE life skill training session', size: IMAGE_SIZES.workshop },
  'english-communication-training': { src: photos.training, alt: 'ND-NOBLE English communication training session', size: IMAGE_SIZES.training },
  'corporate-life-skills': { src: photos.classroom, alt: 'ND-NOBLE corporate life skills training session', size: IMAGE_SIZES.classroom },
  'outbound-and-adventure-training': { src: photos.auditorium, alt: 'ND-NOBLE experiential learning programme', size: IMAGE_SIZES.auditorium },
  'career-counselling': { src: photos.seminar, alt: 'ND-NOBLE career counselling session', size: IMAGE_SIZES.seminar },
  'employability-and-placement-training': { src: photos.seminar, alt: 'ND-NOBLE employability and placement session', size: IMAGE_SIZES.seminar },
  'hr-and-recruitment-assignment': { src: photos.classroom, alt: 'ND-NOBLE HR and recruitment assignment discussion', size: IMAGE_SIZES.classroom },
  'faculty-development-training': { src: photos.classroom, alt: 'ND-NOBLE faculty development training session', size: IMAGE_SIZES.classroom },
};

export const programmes = [
  {
    slug: 'life-skill-training',
    number: '01',
    title: 'Life Skill Training',
    eyebrow: 'Personal capability',
    short:
      'ND—NOBLE’s life skill training in Coimbatore focuses on personal development, confidence, communication, interpersonal relationships and everyday capabilities.',
    metaTitle: 'Life Skill Training in Coimbatore | ND-NOBLE',
    metaDescription:
      'Life skill training in Coimbatore from ND-NOBLE, focusing on confidence, communication, interpersonal relationships and practical everyday capabilities.',
    intro: [
      'Life skills are the practical capabilities that help a person handle everyday situations with clarity, confidence and consideration for others. ND—NOBLE approaches life skill training as personal development that is useful beyond a single classroom or training room.',
      'This programme focuses on communication, confidence, interpersonal relationships and the everyday capabilities that support thoughtful decisions and responsible participation in family, academic and work settings.',
    ],
    focus: [
      'Personal development and self-awareness',
      'Confidence in expression and participation',
      'Everyday communication and listening',
      'Interpersonal relationships and cooperation',
      'Practical life capabilities for changing situations',
    ],
    audiences: [
      'Students adjusting to academic and social expectations',
      'Early-career individuals building confidence',
      'Groups preparing for greater independence and responsibility',
    ],
    outcomes: [
      'Recognise personal strengths and areas for growth',
      'Practice clearer everyday communication',
      'Approach relationships with greater awareness',
      'Apply practical life capabilities in familiar situations',
    ],
    useCases: [
      'A student group developing confidence before a new academic stage',
      'A team whose members need stronger everyday communication',
      'An individual preparing for greater personal or professional responsibility',
    ],
    example: {
      label: 'Related experience',
      title: 'Communication Skills at Hindustan College',
      text: 'ND—NOBLE has published a professional experience highlight about facilitating communication skills development at Hindustan College, focused on clear expression, engagement and confidence.',
      href: '/insights/communication-skills-hindustan/',
    },
    faqs: [
      {
        question: 'What does life skill training cover?',
        answer:
          'It covers personal development, confidence, communication, interpersonal relationships and essential everyday capabilities. The emphasis is on practical relevance rather than abstract instruction.',
      },
      {
        question: 'Who can attend this programme?',
        answer:
          'The programme is relevant to students and individuals who want to strengthen everyday confidence, communication and relationships. ND—NOBLE first understands the group context before shaping the learning path.',
      },
      {
        question: 'How is the programme tailored?',
        answer:
          'ND—NOBLE follows its published approach of understanding people, goals and context, defining objectives, developing practical learning experiences, supporting application and reinforcing progress.',
      },
      {
        question: 'Is this suitable for students and working professionals?',
        answer:
          'The programme is relevant to students adjusting to academic and social expectations, early-career individuals building confidence, and groups preparing for greater responsibility.',
      },
    ],
    benefits: [
      'Clearer everyday expression and listening',
      'Greater awareness of personal strengths and habits',
      'More considered responses in relationships and group settings',
      'Practical reflection that can be applied in academic, family and work contexts',
    ],
    enquiryPrompt:
      'Share the age group or role, the situations participants find challenging, and what you would like them to handle differently.',
    targetKeyword: 'life skill training in Coimbatore',
    searchIntent:
      'Students, early-career individuals or groups seeking practical confidence, communication and everyday life capability.',
    enquiryCta: 'Discuss life skill training',
    image: programmeImage['life-skill-training'],
    related: ['english-communication-training', 'career-counselling', 'outbound-and-adventure-training'],
  },
  {
    slug: 'english-communication-training',
    number: '02',
    title: 'English Communication Training',
    eyebrow: 'Professional expression',
    short:
      'ND—NOBLE’s English communication training in Coimbatore focuses on spoken English, professional communication, vocabulary, fluency, presentation and confidence.',
    metaTitle: 'English Communication Training in Coimbatore | ND-NOBLE',
    metaDescription:
      'English communication training in Coimbatore from ND-NOBLE, covering spoken English, vocabulary, fluency, presentations and professional expression.',
    intro: [
      'English communication is often less about knowing isolated words and more about being able to express ideas clearly in real situations. ND—NOBLE frames this programme around spoken English, professional communication and the confidence to participate.',
      'The focus includes vocabulary, fluency, presentation and everyday professional expression. Learning is connected to the contexts participants actually face, whether in study, interviews, meetings or group discussions.',
    ],
    focus: [
      'Spoken English and everyday fluency',
      'Professional vocabulary and expression',
      'Clearer sentence structure and delivery',
      'Presentation and participation',
      'Confidence in academic and workplace conversations',
    ],
    audiences: [
      'Students preparing for interviews and higher study',
      'Professionals who use English at work',
      'Groups developing presentation and discussion skills',
    ],
    outcomes: [
      'Practice speaking with clearer structure',
      'Use vocabulary relevant to familiar professional situations',
      'Organise short presentations more confidently',
      'Listen and respond more deliberately in discussions',
    ],
    useCases: [
      'A student cohort preparing for campus placement conversations',
      'A team that needs clearer meeting participation',
      'Professionals who want more confident presentation habits',
    ],
    example: {
      label: 'Related experience',
      title: 'Communication Skills at Hindustan College',
      text: 'ND—NOBLE has published a professional experience highlight about communication skills development at Hindustan College, designed to help participants express themselves clearly and build confidence.',
      href: '/insights/communication-skills-hindustan/',
    },
    faqs: [
      {
        question: 'Is this only a grammar programme?',
        answer:
          'No. The published focus includes spoken English, professional communication, vocabulary, fluency, presentation and confidence. Grammar is treated as a support for real expression, not as the only goal.',
      },
      {
        question: 'Can this be linked with placement preparation?',
        answer:
          'Yes. Communication is one part of employability readiness, and this programme can be connected with ND—NOBLE’s employability and placement training.',
      },
      {
        question: 'How does ND—NOBLE shape the session?',
        answer:
          'The team begins by understanding participants and context, then defines objectives and develops practical learning experiences before supporting application and reflection.',
      },
      {
        question: 'Is this spoken English training for workplace situations?',
        answer:
          'Yes. The published focus includes spoken English, professional vocabulary, fluency, presentations and participation in academic or workplace conversations.',
      },
    ],
    benefits: [
      'More confident participation in conversations and presentations',
      'Vocabulary connected to familiar academic or workplace situations',
      'Clearer structure when explaining ideas',
      'More deliberate listening and response in discussions',
    ],
    enquiryPrompt:
      'Share who will attend, where English is used, and the speaking situations they need to prepare for.',
    targetKeyword: 'English communication training in Coimbatore',
    searchIntent:
      'Students or professionals who need spoken English and clearer expression in meetings, interviews or presentations.',
    enquiryCta: 'Discuss English communication training',
    image: programmeImage['english-communication-training'],
    related: ['employability-and-placement-training', 'corporate-life-skills', 'life-skill-training'],
  },
  {
    slug: 'corporate-life-skills',
    number: '03',
    title: 'Corporate Life Skills',
    eyebrow: 'People and performance',
    short:
      'ND—NOBLE’s corporate life skills training in Coimbatore focuses on workplace behaviour, professional communication, teamwork, leadership, time management and organizational effectiveness.',
    metaTitle: 'Corporate Life Skills Training in Coimbatore | ND-NOBLE',
    metaDescription:
      'Corporate life skills training in Coimbatore from ND-NOBLE for workplace communication, teamwork, leadership, time management and organizational effectiveness.',
    intro: [
      'Technical capability alone does not determine how well people work together. Corporate life skills address the behaviours and habits that shape professional relationships, team performance and everyday organizational effectiveness.',
      'ND—NOBLE’s programme focuses on workplace behaviour, professional communication, teamwork, leadership, time management and organizational effectiveness, with practical learning connected to the reality of the participants’ roles.',
    ],
    focus: [
      'Workplace behaviour and professional conduct',
      'Communication across roles and teams',
      'Teamwork and collaboration',
      'Leadership and responsibility',
      'Time management and organizational effectiveness',
    ],
    audiences: [
      'Corporate professionals and teams',
      'New managers and team leads',
      'Organizations developing workplace capability',
    ],
    outcomes: [
      'Recognise how behaviour affects team effectiveness',
      'Practice clearer workplace communication',
      'Understand the fundamentals of collaboration and leadership',
      'Approach time and priorities with greater intention',
    ],
    useCases: [
      'A team improving everyday collaboration',
      'New team leads building leadership habits',
      'An organization strengthening professional communication',
    ],
    example: {
      label: 'Related experience',
      title: 'Community Engagement and CSR Initiatives',
      text: 'ND—NOBLE publishes an insight about participation in education and CSR initiatives that extend learning beyond conventional settings and support community connection.',
      href: '/insights/community-engagement-csr/',
    },
    faqs: [
      {
        question: 'What is covered in corporate life skills?',
        answer:
          'The published focus includes workplace behaviour, professional communication, teamwork, leadership, time management and organizational effectiveness.',
      },
      {
        question: 'Is this a leadership programme?',
        answer:
          'Leadership is one part of the programme, alongside communication, teamwork and effectiveness. ND—NOBLE shapes emphasis according to the people, goals and context it first understands.',
      },
      {
        question: 'Can this be linked with outbound training?',
        answer:
          'Yes. Outbound and adventure training addresses teamwork, collaboration and leadership through experiential activities, so the two programmes can be connected where relevant.',
      },
      {
        question: 'How is corporate training tailored to an organization?',
        answer:
          'ND—NOBLE begins by understanding the people, goals and context, then defines objectives and develops practical learning experiences before supporting application and reflection.',
      },
    ],
    benefits: [
      'A shared language for workplace communication and collaboration',
      'Clearer expectations around roles, ownership and follow-through',
      'More intentional approaches to time and priorities',
      'Practical reflection on how behaviour affects team effectiveness',
    ],
    enquiryPrompt:
      'Share the team context, the behaviours you want to reinforce, and how success will be observed at work.',
    targetKeyword: 'corporate life skills training in Coimbatore',
    searchIntent:
      'Organizations and teams seeking workplace communication, collaboration, leadership and time management development.',
    enquiryCta: 'Discuss corporate training in Coimbatore',
    image: programmeImage['corporate-life-skills'],
    related: ['outbound-and-adventure-training', 'hr-and-recruitment-assignment', 'english-communication-training'],
  },
  {
    slug: 'outbound-and-adventure-training',
    number: '04',
    title: 'Outbound and Adventure Training',
    eyebrow: 'Experiential learning',
    short:
      'ND—NOBLE’s outbound and adventure training in Coimbatore focuses on experiential learning, teamwork, collaboration, leadership, trust and practical problem-solving.',
    metaTitle: 'Outbound and Adventure Training in Coimbatore | ND-NOBLE',
    metaDescription:
      'Outbound and adventure training in Coimbatore from ND-NOBLE, using experiential activities to develop teamwork, leadership, trust and problem-solving.',
    intro: [
      'Some learning becomes clearer when participants step outside familiar routines. Outbound and adventure training uses experiential activities as a setting for observing behaviour, practising collaboration and reflecting on how people work together.',
      'The programme focuses on teamwork, collaboration, leadership, trust and practical problem-solving. Activities are meaningful because they are connected back to everyday work and relationships through reflection.',
    ],
    focus: [
      'Experiential learning through outdoor activities',
      'Teamwork and collaboration',
      'Leadership in unfamiliar situations',
      'Trust and mutual support',
      'Practical problem-solving and reflection',
    ],
    audiences: [
      'Corporate teams developing collaboration',
      'Student groups building trust and leadership',
      'Groups working through change or new team formation',
    ],
    outcomes: [
      'Observe team behaviours in a different setting',
      'Practice collaboration and shared problem-solving',
      'Explore leadership and trust through activity',
      'Reflect on how learning transfers back to work or study',
    ],
    useCases: [
      'A newly formed team building working relationships',
      'A student group practising cooperation and leadership',
      'A team using experiential learning to complement classroom sessions',
    ],
    example: {
      label: 'Related experience',
      title: 'Creative Learning Interaction',
      text: 'ND—NOBLE publishes an insight about an interaction with Geetha Nair that highlighted creative learning, curiosity, reflection and thoughtful personal growth.',
      href: '/insights/creative-learning-geetha-nair/',
    },
    faqs: [
      {
        question: 'What makes outbound training different?',
        answer:
          'The learning happens through experience. Activities create situations where teamwork, leadership, trust and problem-solving can be practised and then reflected upon.',
      },
      {
        question: 'Is it only an outdoor activity programme?',
        answer:
          'No. The outdoor setting is the method; the purpose is experiential learning that connects back to collaboration, leadership and practical problem-solving.',
      },
      {
        question: 'Can it be combined with corporate life skills?',
        answer:
          'Yes. Corporate life skills covers related workplace behaviours, while outbound training provides an experiential setting to practise and reflect on them.',
      },
      {
        question: 'Can outbound training be arranged for teams in Coimbatore?',
        answer:
          'ND—NOBLE is based in Coimbatore and shapes outbound programmes around the group, teamwork theme and practical requirements shared during enquiry.',
      },
    ],
    benefits: [
      'Practice collaboration in situations outside routine work',
      'Observed examples of leadership, trust and shared problem-solving',
      'Structured reflection that connects activities back to work or study',
      'A common experience teams can refer to after the programme',
    ],
    enquiryPrompt:
      'Share the group size, the teamwork theme you want to develop, and any access or safety requirements.',
    targetKeyword: 'outbound training in Coimbatore',
    searchIntent:
      'Teams and student groups wanting experiential teamwork, leadership and trust development outside routine settings.',
    enquiryCta: 'Discuss outbound training',
    image: programmeImage['outbound-and-adventure-training'],
    related: ['corporate-life-skills', 'life-skill-training', 'faculty-development-training'],
  },
  {
    slug: 'career-counselling',
    number: '05',
    title: 'Career Counselling',
    eyebrow: 'Direction and clarity',
    short:
      'ND—NOBLE’s career counselling in Coimbatore focuses on career awareness, individual strengths, career pathways, professional goals and informed decisions.',
    metaTitle: 'Career Counselling in Coimbatore | ND-NOBLE',
    metaDescription:
      'Career counselling in Coimbatore from ND-NOBLE, focusing on strengths, career pathways, professional goals and informed decisions.',
    intro: [
      'Career decisions are easier when people understand their strengths, interests and the paths available to them. ND—NOBLE approaches career counselling as a structured conversation that supports awareness and informed choice.',
      'The programme focuses on career awareness, individual strengths, possible pathways, professional goals and the decisions that follow. It is intended to help participants move from vague ambition to a clearer sense of direction.',
    ],
    focus: [
      'Career awareness and self-understanding',
      'Individual strengths and preferences',
      'Career pathways and options',
      'Professional goal setting',
      'Informed decision-making',
    ],
    audiences: [
      'Students choosing a direction after school or college',
      'Early-career individuals reviewing a path',
      'People returning to learning or work with a new goal',
    ],
    outcomes: [
      'Describe strengths and interests more clearly',
      'Compare possible pathways with greater awareness',
      'Frame realistic professional goals',
      'Make career decisions with a clearer rationale',
    ],
    useCases: [
      'A student narrowing down study or work options',
      'A graduate preparing for a first career decision',
      'An individual reconsidering a professional direction',
    ],
    example: {
      label: 'Related experience',
      title: 'Resume Building and Job Readiness at Bharathiar University',
      text: 'ND—NOBLE has published a professional experience highlight about supporting students with resume building and job readiness at Bharathiar University.',
      href: '/insights/resume-building-job-readiness/',
    },
    faqs: [
      {
        question: 'What does career counselling include?',
        answer:
          'It includes career awareness, individual strengths, career pathways, professional goals and informed career decisions, shaped around the person or group involved.',
      },
      {
        question: 'Does it guarantee a particular career?',
        answer:
          'No. The purpose is to support clearer understanding and better-informed decisions. Career outcomes depend on many factors beyond a counselling conversation.',
      },
      {
        question: 'How does it connect to employability training?',
        answer:
          'Career counselling clarifies direction, while employability and placement training develops practical readiness such as resumes, interviews and workplace communication.',
      },
      {
        question: 'Can career counselling help a student choose a pathway?',
        answer:
          'It supports career awareness, strengths understanding and comparison of possible pathways. It does not promise a particular career outcome.',
      },
    ],
    benefits: [
      'A clearer view of strengths, interests and possible pathways',
      'More deliberate goal setting',
      'A rationale for comparing options',
      'Better prepared conversations about next steps',
    ],
    enquiryPrompt:
      'Share the participants’ stage, the decisions they face, and the support already available to them.',
    targetKeyword: 'career counselling in Coimbatore',
    searchIntent:
      'Students and early-career people who need clearer direction, strengths awareness and a rationale for comparing pathways.',
    enquiryCta: 'Discuss career counselling',
    image: programmeImage['career-counselling'],
    related: ['employability-and-placement-training', 'life-skill-training', 'english-communication-training'],
  },
  {
    slug: 'employability-and-placement-training',
    number: '06',
    title: 'Employability and Placement Training',
    eyebrow: 'Workplace readiness',
    short:
      'ND—NOBLE’s employability skills training in Coimbatore focuses on interview preparation, resume development, workplace readiness, communication and employment skills.',
    metaTitle: 'Employability Skills Training in Coimbatore | ND-NOBLE',
    metaDescription:
      'Employability skills training in Coimbatore from ND-NOBLE, covering resumes, interviews, workplace readiness and communication for job seekers.',
    intro: [
      'Employability is the bridge between learning and meaningful participation in work. ND—NOBLE’s programme focuses on the practical capabilities students and early-career candidates need as they approach employment.',
      'The emphasis includes interview preparation, resume development, workplace readiness, communication and employment skills. These areas are approached together, so a candidate learns not only how to present experience but also how to understand the workplace they are entering.',
    ],
    focus: [
      'Resume development and job readiness',
      'Interview preparation and practice',
      'Workplace readiness and professional expectations',
      'Communication for employment situations',
      'Core employment skills',
    ],
    audiences: [
      'Students approaching campus placement',
      'Graduates preparing for first employment',
      'Early-career candidates refreshing employability skills',
    ],
    outcomes: [
      'Present strengths and experiences more clearly on a resume',
      'Prepare for common interview conversations',
      'Understand everyday workplace expectations',
      'Practise communication used in employment settings',
    ],
    useCases: [
      'A final-year student preparing for placement drives',
      'A graduate building a first professional resume',
      'A group practising interviews before entering employment',
    ],
    example: {
      label: 'Related experience',
      title: 'Resume Building and Job Readiness at Bharathiar University',
      text: 'ND—NOBLE has published a professional experience highlight about resume building and job readiness work at Bharathiar University, helping students present strengths and prepare for the transition from education to employment.',
      href: '/insights/resume-building-job-readiness/',
    },
    faqs: [
      {
        question: 'What does placement training cover?',
        answer:
          'The published focus includes interview preparation, resume development, workplace readiness, communication and employment skills.',
      },
      {
        question: 'Is placement guaranteed?',
        answer:
          'No. The programme prepares participants for opportunities; hiring decisions rest with employers and depend on many factors.',
      },
      {
        question: 'How does this relate to career counselling?',
        answer:
          'Career counselling helps clarify direction. Employability and placement training then supports the practical presentation and readiness needed to pursue a chosen direction.',
      },
      {
        question: 'Does employability training include resume and interview preparation?',
        answer:
          'Yes. The published focus includes resume development, interview preparation, workplace readiness, communication and core employment skills.',
      },
    ],
    benefits: [
      'A resume that presents relevant strengths clearly',
      'More prepared responses to common interview questions',
      'A clearer understanding of workplace expectations',
      'Practice in communication used during hiring conversations',
    ],
    enquiryPrompt:
      'Share the course or hiring context, the roles participants are targeting, and the interview format they expect.',
    targetKeyword: 'employability skills training in Coimbatore',
    searchIntent:
      'Students, graduates and early-career candidates preparing resumes, interviews and workplace readiness.',
    enquiryCta: 'Discuss employability training',
    image: programmeImage['employability-and-placement-training'],
    related: ['career-counselling', 'english-communication-training', 'life-skill-training'],
  },
  {
    slug: 'hr-and-recruitment-assignment',
    number: '07',
    title: 'HR and Recruitment Assignment',
    eyebrow: 'People operations',
    short:
      'ND—NOBLE’s HR and recruitment assignment support in Coimbatore focuses on recruitment processes, candidate evaluation, interviewing and HR coordination.',
    metaTitle: 'HR and Recruitment Assignment Support in Coimbatore | ND-NOBLE',
    metaDescription:
      'HR and recruitment assignment support in Coimbatore from ND-NOBLE, covering recruitment processes, candidate evaluation, interviewing and HR coordination.',
    intro: [
      'Recruitment and HR coordination involve more than filling a role. They require clear process, thoughtful evaluation and communication that respects both organizational needs and candidate experience.',
      'This programme focuses on recruitment processes, candidate evaluation, interviewing, HR coordination and related professional assignments. It is designed around practical people-operations capability rather than abstract theory.',
    ],
    focus: [
      'Recruitment process awareness',
      'Candidate evaluation approaches',
      'Interviewing and structured conversation',
      'HR coordination and follow-through',
      'Related professional assignments',
    ],
    audiences: [
      'HR professionals and coordinators',
      'Team leaders involved in hiring',
      'People preparing for HR responsibilities',
    ],
    outcomes: [
      'Understand the stages of a recruitment process',
      'Approach candidate evaluation with clearer criteria',
      'Practise more structured interview conversations',
      'Coordinate HR tasks with greater follow-through',
    ],
    useCases: [
      'An HR team reviewing its recruitment coordination',
      'A hiring panel preparing for interviews',
      'A professional taking on HR responsibilities',
    ],
    example: {
      label: 'Related partner',
      title: 'Empower India HR',
      text: 'The ND—NOBLE website lists Empower India HR as an HR partner and links to its LinkedIn profile. The partnership is shown on the existing site; no additional endorsement is claimed here.',
      href: 'https://www.linkedin.com/in/empowerindiahr',
      external: true,
    },
    faqs: [
      {
        question: 'What is meant by HR and recruitment assignment?',
        answer:
          'It refers to practical work connected to recruitment processes, candidate evaluation, interviewing, HR coordination and related professional assignments.',
      },
      {
        question: 'Is this a placement agency service?',
        answer:
          'The published programme description focuses on recruitment processes and HR assignments. It does not claim guaranteed placement or a specific hiring outcome.',
      },
      {
        question: 'How does it relate to corporate life skills?',
        answer:
          'Both involve people and organizational effectiveness. Corporate life skills develops broader workplace capability; this programme focuses on recruitment and HR coordination.',
      },
      {
        question: 'Can this support an HR team reviewing its recruitment process?',
        answer:
          'Yes. The programme focuses on recruitment stages, candidate evaluation, structured interviews and coordination tasks, shaped around the process shared at enquiry.',
      },
    ],
    benefits: [
      'Clearer stages in the recruitment process',
      'More consistent criteria for candidate evaluation',
      'More structured interview conversations',
      'Better follow-through on HR coordination tasks',
    ],
    enquiryPrompt:
      'Share the recruitment tasks involved, who will participate, and the process you want to strengthen.',
    targetKeyword: 'HR recruitment training in Coimbatore',
    searchIntent:
      'HR teams, coordinators and hiring panels needing clearer recruitment processes, evaluation criteria and follow-through.',
    enquiryCta: 'Discuss HR recruitment support',
    image: programmeImage['hr-and-recruitment-assignment'],
    related: ['corporate-life-skills', 'faculty-development-training', 'employability-and-placement-training'],
  },
  {
    slug: 'faculty-development-training',
    number: '08',
    title: 'Faculty Development Training',
    eyebrow: 'Educator growth',
    short:
      'ND—NOBLE’s faculty development training in Coimbatore focuses on teaching effectiveness, professional development, communication, instructional practices and continuous learning.',
    metaTitle: 'Faculty Development Training in Coimbatore | ND-NOBLE',
    metaDescription:
      'Faculty development training in Coimbatore from ND-NOBLE, focused on teaching effectiveness, communication, instructional practices and continuous learning.',
    intro: [
      'Faculty development is about strengthening the practice of teaching and the conditions in which learning happens. ND—NOBLE approaches it as professional growth for educators, centred on teaching effectiveness and continuous improvement.',
      'The programme focuses on teaching effectiveness, professional development, communication, instructional practices and continuous learning. It recognises educators as learners whose reflection and development directly shape the experience of students.',
    ],
    focus: [
      'Teaching effectiveness and classroom presence',
      'Professional development for educators',
      'Communication with students and colleagues',
      'Instructional practice and learning design',
      'Continuous reflection and improvement',
    ],
    audiences: [
      'School and college faculty',
      'Educators taking on new teaching responsibilities',
      'Faculty groups reviewing teaching practice',
    ],
    outcomes: [
      'Reflect on existing teaching practices',
      'Consider clearer communication with learners',
      'Explore practical instructional approaches',
      'Build habits of continuous professional development',
    ],
    useCases: [
      'A faculty group beginning a development initiative',
      'Educators preparing for new instructional responsibilities',
      'An institution reflecting on teaching effectiveness',
    ],
    example: {
      label: 'Related experience',
      title: 'Faculty Development at VV Vani Vidyalaya',
      text: 'ND—NOBLE has published a professional experience highlight about faculty development initiatives at VV Vani Vidyalaya, focused on professional practice, reflective growth and learning environments.',
      href: '/insights/faculty-development-vv-vani/',
    },
    faqs: [
      {
        question: 'What does faculty development training cover?',
        answer:
          'It covers teaching effectiveness, professional development, communication, instructional practices and continuous learning.',
      },
      {
        question: 'Is this a certification for teachers?',
        answer:
          'ND—NOBLE states that participants who successfully complete programmes receive a Certificate of Completion. No external accreditation or teaching qualification is claimed on this page.',
      },
      {
        question: 'How is the programme shaped?',
        answer:
          'ND—NOBLE first understands the educators, goals and context, then defines objectives and develops practical learning experiences before supporting application and reflection.',
      },
      {
        question: 'Can this be arranged for a school or college faculty group?',
        answer:
          'Yes. The programme is relevant to school and college faculty, educators taking on new teaching responsibilities and faculty groups reviewing teaching practice.',
      },
    ],
    benefits: [
      'Reflection on current teaching practice',
      'Clearer communication with learners and colleagues',
      'Practical instructional approaches to try in context',
      'Habits of continuous professional development',
    ],
    enquiryPrompt:
      'Share the educators’ roles, the learner group, and the teaching practice you want to develop.',
    targetKeyword: 'faculty development training in Coimbatore',
    searchIntent:
      'School and college faculty or faculty groups seeking reflective practice, clearer communication and practical instructional approaches.',
    enquiryCta: 'Discuss faculty development',
    image: programmeImage['faculty-development-training'],
    related: ['corporate-life-skills', 'hr-and-recruitment-assignment', 'life-skill-training'],
  },
];

export const programmeBySlug = Object.fromEntries(programmes.map((item) => [item.slug, item]));

const articleExtras = {
  'resume-building-job-readiness': {
    slug: 'resume-building-job-readiness',
    relatedProgramme: 'employability-and-placement-training',
    intro: [
      'A resume is often the first structured introduction a candidate gives an employer. In a job-readiness context, it is less about listing everything and more about presenting relevant strengths clearly.',
      'At Bharathiar University, ND—NOBLE contributed to resume building and job readiness initiatives focused on helping students present their strengths and prepare for the transition from education to employment.',
    ],
    sections: [
      {
        heading: 'Start with relevance, not volume',
        paragraphs: [
          'A useful resume helps a reader understand what a candidate can contribute. That begins with selecting experiences, skills and achievements that relate to the opportunity being pursued. A longer document is not automatically a stronger one.',
          'Students often undervalue academic projects, volunteer work, informal responsibilities and part-time contributions. These can be useful when described accurately and linked to the role in view.',
        ],
      },
      {
        heading: 'Make strengths easy to see',
        paragraphs: [
          'Clear headings, consistent structure and specific language make a resume easier to read. The aim is not decoration; it is reducing the effort required to understand a candidate’s background.',
          'When students can explain what they did, what they learned and what they contributed, the resume becomes a starting point for a better conversation rather than a static document.',
        ],
      },
      {
        heading: 'Connect the resume to interview readiness',
        paragraphs: [
          'Resume building and interview preparation work best together. A claim on a resume should be something the candidate can discuss with clarity and honesty in an interview.',
          'Job readiness also includes understanding professional expectations, listening carefully and asking informed questions. These are practical capabilities that can be developed before a first opportunity arrives.',
        ],
      },
    ],
    takeaways: [
      'Choose relevant content over exhaustive content.',
      'Describe contributions in clear, specific language.',
      'Prepare to discuss every item on the resume honestly.',
      'Treat resume writing as part of broader job readiness.',
    ],
  },
  'communication-skills-hindustan': {
    slug: 'communication-skills-hindustan',
    relatedProgramme: 'english-communication-training',
    intro: [
      'Communication skills shape how people participate in learning, work and relationships. Confidence grows when expression is practised in situations that feel relevant to the participant.',
      'At Hindustan College, ND—NOBLE facilitated communication skills development designed to help participants express themselves clearly, engage effectively and build confidence in academic and professional settings.',
    ],
    sections: [
      {
        heading: 'Clarity before complexity',
        paragraphs: [
          'Effective communication begins with a clear intention. Before choosing words, it helps to know what needs to be shared, who is listening and what response is hoped for.',
          'In academic and professional settings, clarity often matters more than elaborate language. A straightforward idea expressed well is more useful than a complicated one that obscures the point.',
        ],
      },
      {
        heading: 'Listening is part of communication',
        paragraphs: [
          'Communication is not only speaking. Listening, observing reactions and responding to context are equally important. They help a speaker adjust without losing the core message.',
          'Group discussions and practical exercises can reveal habits that are hard to notice in isolation, such as interrupting, avoiding a question or assuming agreement too quickly.',
        ],
      },
      {
        heading: 'Confidence is built through practice',
        paragraphs: [
          'Confidence is rarely created by instruction alone. It grows through repeated, supported opportunities to speak, present, ask questions and receive constructive reflection.',
          'The purpose of communication development is not to make everyone sound identical. It is to help each person express ideas with greater command and participate more fully.',
        ],
      },
    ],
    takeaways: [
      'Define the message before choosing the words.',
      'Listen and respond to the context, not only to your own script.',
      'Practise in realistic academic and professional situations.',
      'Build confidence without trying to erase individual voice.',
    ],
  },
  'faculty-development-vv-vani': {
    slug: 'faculty-development-vv-vani',
    relatedProgramme: 'faculty-development-training',
    intro: [
      'Faculty development works best when it treats educators as reflective professionals. Teaching quality is shaped by ongoing choices about communication, instructional practice and response to learner needs.',
      'At VV Vani Vidyalaya, ND—NOBLE delivered faculty development initiatives focused on strengthening professional practice, reflective growth and impactful learning environments.',
    ],
    sections: [
      {
        heading: 'Reflect on the learning environment',
        paragraphs: [
          'A learning environment is created by many small decisions: how questions are invited, how feedback is given, how participation is encouraged and how mistakes are handled.',
          'Reflection gives educators a way to examine those decisions rather than relying only on habit. It supports thoughtful adjustment instead of constant reinvention.',
        ],
      },
      {
        heading: 'Communication shapes instruction',
        paragraphs: [
          'Instructional practice includes the way ideas are explained, connected and revisited. Clear communication helps learners understand not only what is being taught, but why it matters.',
          'Faculty development can also strengthen the way educators listen to learners, interpret confusion and adapt an explanation without abandoning the learning objective.',
        ],
      },
      {
        heading: 'Development is continuous',
        paragraphs: [
          'A single session cannot contain all the answers to teaching practice. Lasting development comes from returning to ideas, trying them in context and reflecting on what changed.',
          'The purpose is not to prescribe one style of teaching. It is to support educators in building a practice that is intentional, responsive and sustainable.',
        ],
      },
    ],
    takeaways: [
      'Treat teaching practice as something that can be examined and improved.',
      'Connect instructional choices to the learner experience.',
      'Use reflection to support steady, realistic development.',
      'Value communication as part of teaching, not separate from it.',
    ],
  },
  'creative-learning-geetha-nair': {
    slug: 'creative-learning-geetha-nair',
    relatedProgramme: 'life-skill-training',
    intro: [
      'Creative learning begins when curiosity is given room. It is not limited to artistic activity; it can appear in the way a question is framed, a problem is approached or an idea is connected to lived experience.',
      'Through an interaction with Geetha Nair, ND—NOBLE highlighted the value of creative learning experiences that inspire curiosity, reflection and thoughtful personal growth.',
    ],
    sections: [
      {
        heading: 'Curiosity opens the learning path',
        paragraphs: [
          'People learn more deeply when a subject connects to something they already wonder about. Curiosity turns information into a question worth exploring.',
          'A learning environment that welcomes questions can help participants move beyond memorising answers toward forming their own understanding.',
        ],
      },
      {
        heading: 'Reflection turns experience into learning',
        paragraphs: [
          'An activity by itself is not automatically educational. Reflection helps participants notice what happened, why it mattered and how it might apply elsewhere.',
          'Creative learning therefore needs both space to explore and time to make sense of the experience. The two together are more valuable than novelty alone.',
        ],
      },
      {
        heading: 'Personal growth is not a fixed formula',
        paragraphs: [
          'Different people grow through different experiences. Some discover confidence through expression; others through collaboration, observation or problem-solving.',
          'The role of a learning experience is to create conditions for that growth, not to dictate a single path for everyone.',
        ],
      },
    ],
    takeaways: [
      'Make room for questions, not only answers.',
      'Connect new ideas to lived experience.',
      'Use reflection to convert activity into learning.',
      'Allow different people to grow in different ways.',
    ],
  },
  'community-engagement-csr': {
    slug: 'community-engagement-csr',
    relatedProgramme: 'corporate-life-skills',
    intro: [
      'Learning becomes more meaningful when it connects to the wider community. Education and CSR initiatives can create spaces where people contribute, collaborate and understand responsibilities beyond their immediate roles.',
      'ND—NOBLE participates in education and CSR initiatives that extend learning beyond conventional settings, supporting community engagement and meaningful social contribution.',
    ],
    sections: [
      {
        heading: 'Engagement is more than participation',
        paragraphs: [
          'Community engagement is strongest when people understand the purpose of their involvement and the needs of the context they are entering. Presence alone is not impact.',
          'Purposeful participation asks participants to listen, cooperate and act with respect for the people and places involved.',
        ],
      },
      {
        heading: 'Learning through contribution',
        paragraphs: [
          'Contribution can be a powerful learning setting. It invites people to apply communication, teamwork and responsibility in situations where the outcome matters to others.',
          'That kind of experience can complement formal training by grounding abstract ideas in real relationships and shared work.',
        ],
      },
      {
        heading: 'Keep the purpose clear',
        paragraphs: [
          'CSR and education initiatives should be approached with clarity and humility. The focus should remain on meaningful contribution rather than visibility or recognition.',
          'ND—NOBLE’s published description emphasises purposeful learning and community connection; no specific outcome or beneficiary count is claimed here.',
        ],
      },
    ],
    takeaways: [
      'Understand the context before participating.',
      'Connect contribution with communication, teamwork and responsibility.',
      'Prioritise meaningful learning over visibility.',
      'Do not claim impact that has not been verified.',
    ],
  },
};

const articleImageSizes = {
  'resume-building-job-readiness': IMAGE_SIZES.seminar,
  'communication-skills-hindustan': IMAGE_SIZES.training,
  'faculty-development-vv-vani': IMAGE_SIZES.classroom,
  'creative-learning-geetha-nair': IMAGE_SIZES.auditorium,
  'community-engagement-csr': IMAGE_SIZES.workshop,
};

export const insights = news.map((item) => {
  const extra = articleExtras[item.id];
  if (!extra) throw new Error(`Missing article content for insight: ${item.id}`);
  return {
    slug: extra.slug,
    id: item.id,
    title: item.title,
    category: item.category,
    context: item.date,
    label: item.readTime,
    excerpt: item.excerpt,
    sourceBody: item.body,
    image: item.image,
    imageAlt: item.alt,
    imageSize: articleImageSizes[item.id],
    author: 'ND—NOBLE',
    relatedProgramme: extra.relatedProgramme,
    intro: extra.intro,
    sections: extra.sections,
    takeaways: extra.takeaways,
  };
});

export const insightBySlug = Object.fromEntries(insights.map((item) => [item.slug, item]));

export const approachCopy = approachSteps;
