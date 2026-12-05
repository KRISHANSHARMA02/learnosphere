"use client";
import React from "react";
import CbseSyllabusDocRenderer from "@/components/CbseSyllabusDocRenderer";
import SyllabusVisitTracker from "@/components/SyllabusVisitTracker";

const H1_TEXT = "CBSE Class 10 Syllabus: Subjects, Curriculum Structure and Study Guide";
const CONTENT_BLOCKS = [
  {
    "type": "p",
    "text": "The CBSE Class 10 syllabus provides a framework for what students learn across languages, Mathematics, Science, Social Science and other academic areas. It helps students understand their subjects, organize their studies and prepare for school assessments and board examinations.",
    "segs": [
      {
        "text": "The "
      },
      {
        "text": "CBSE Class 10 syllabus"
      },
      {
        "text": " provides a framework for what students learn across languages, Mathematics, Science, Social Science and other academic areas. It helps students understand their subjects, organize their studies and prepare for school assessments and board examinations."
      }
    ]
  },
  {
    "type": "p",
    "text": "Class 10 is an important stage in a student's academic journey. Students study a range of subjects that develop their knowledge, reasoning, communication and problem-solving skills. Understanding the syllabus helps them identify the areas they need to study and plan their preparation in a structured way.",
    "segs": [
      {
        "text": "Class 10 is an important stage in a student's academic journey. Students study a range of subjects that develop their knowledge, reasoning, communication and problem-solving skills. Understanding the syllabus helps them identify the areas they need to study and plan their preparation in a structured way."
      }
    ]
  },
  {
    "type": "p",
    "text": "The curriculum includes subject-wise learning requirements, academic activities and assessment components. The exact chapters, examination pattern and subject requirements can vary according to the academic session. Students should therefore use the syllabus prescribed for their current session when checking chapter lists, marks distribution and examination details.",
    "segs": [
      {
        "text": "The curriculum includes subject-wise learning requirements, academic activities and assessment components. The exact chapters, examination pattern and subject requirements can vary according to the academic session. Students should therefore use the syllabus prescribed for their current session when checking chapter lists, marks distribution and examination details."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Understanding the CBSE Class 10 Syllabus",
    "segs": [
      {
        "text": "Understanding the CBSE Class 10 Syllabus"
      }
    ]
  },
  {
    "type": "p",
    "text": "The CBSE Class 10 curriculum is designed to develop subject knowledge as well as the ability to apply what students learn. It includes languages, core academic subjects, elective options and school-level assessment areas.",
    "segs": [
      {
        "text": "The CBSE Class 10 curriculum is designed to develop subject knowledge as well as the ability to apply what students learn. It includes languages, core academic subjects, elective options and school-level assessment areas."
      }
    ]
  },
  {
    "type": "p",
    "text": "The syllabus serves several purposes:",
    "segs": [
      {
        "text": "The syllabus serves several purposes:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "Defines learning requirements:"
        },
        {
          "text": " It outlines the subjects and learning areas students are expected to study."
        }
      ],
      [
        {
          "text": "Supports organised preparation:"
        },
        {
          "text": " It helps students divide their study time according to their subjects and learning needs."
        }
      ],
      [
        {
          "text": "Builds conceptual understanding:"
        },
        {
          "text": " It encourages students to understand concepts rather than depend only on memorisation."
        }
      ],
      [
        {
          "text": "Develops practical skills:"
        },
        {
          "text": " Activities, projects and subject-related tasks help students connect classroom learning with practical situations."
        }
      ],
      [
        {
          "text": "Guides assessment preparation:"
        },
        {
          "text": " It helps students understand what they need to cover before school examinations and board assessments."
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "Students should use the syllabus as a study guide throughout the academic session, not just as a document to check before examinations.",
    "segs": [
      {
        "text": "Students should use the syllabus as a study guide throughout the academic session, not just as a document to check before examinations."
      }
    ]
  },
  {
    "type": "h2",
    "text": "CBSE Class 10 Subjects List",
    "segs": [
      {
        "text": "CBSE Class 10 Subjects List"
      }
    ]
  },
  {
    "type": "p",
    "text": "The CBSE Class 10 curriculum includes different subject groups. These generally cover languages, main academic subjects, elective subjects and areas assessed at the school level.",
    "segs": [
      {
        "text": "The CBSE Class 10 curriculum includes different subject groups. These generally cover languages, main academic subjects, elective subjects and areas assessed at the school level."
      }
    ]
  },
  {
    "type": "table",
    "rows": [
      [
        "Subject group",
        "Examples"
      ],
      [
        "Languages",
        "English, Hindi and other language options"
      ],
      [
        "Main academic subjects",
        "Mathematics, Science and Social Science"
      ],
      [
        "Other academic electives",
        "Computer Applications, Home Science, Painting, Music and other approved subjects"
      ],
      [
        "School-level assessment areas",
        "Health and Physical Education, Art Education and Work Experience"
      ]
    ]
  },
  {
    "type": "p",
    "text": "The language options may include English Language and Literature, English Communicative, Hindi Course A and Hindi Course B, along with other languages offered under the CBSE curriculum.",
    "segs": [
      {
        "text": "The language options may include English Language and Literature, English Communicative, Hindi Course A and Hindi Course B, along with other languages offered under the CBSE curriculum."
      }
    ]
  },
  {
    "type": "p",
    "text": "The subjects available to a student depend on the applicable CBSE scheme and the options offered by the school. Students should confirm their selected subjects and combinations with their school.",
    "segs": [
      {
        "text": "The subjects available to a student depend on the applicable CBSE scheme and the options offered by the school. Students should confirm their selected subjects and combinations with their school."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Understanding the Main Subjects in Class 10",
    "segs": [
      {
        "text": "Understanding the Main Subjects in Class 10"
      }
    ]
  },
  {
    "type": "p",
    "text": "The main academic subjects help students build a foundation in mathematical reasoning, scientific understanding, social awareness and communication. Each subject develops a different set of skills.",
    "segs": [
      {
        "text": "The main academic subjects help students build a foundation in mathematical reasoning, scientific understanding, social awareness and communication. Each subject develops a different set of skills."
      }
    ]
  },
  {
    "type": "h3",
    "text": "1. Mathematics",
    "segs": [
      {
        "text": "1. Mathematics"
      }
    ]
  },
  {
    "type": "p",
    "text": "Mathematics develops logical thinking, numerical ability and problem-solving skills. Students learn to understand mathematical relationships, work with different types of problems and apply concepts to practical situations.",
    "segs": [
      {
        "text": "Mathematics develops logical thinking, numerical ability and problem-solving skills. Students learn to understand mathematical relationships, work with different types of problems and apply concepts to practical situations."
      }
    ]
  },
  {
    "type": "p",
    "text": "The broad areas of mathematical learning include:",
    "segs": [
      {
        "text": "The broad areas of mathematical learning include:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "Number systems and numerical relationships"
        }
      ],
      [
        {
          "text": "Algebra and equations"
        }
      ],
      [
        {
          "text": "Coordinate geometry"
        }
      ],
      [
        {
          "text": "Geometry and mathematical reasoning"
        }
      ],
      [
        {
          "text": "Trigonometry"
        }
      ],
      [
        {
          "text": "Mensuration"
        }
      ],
      [
        {
          "text": "Statistics and probability"
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "Regular practice is important for understanding mathematical concepts. Students should work through examples, solve different types of questions and review the steps used to reach an answer.",
    "segs": [
      {
        "text": "Regular practice is important for understanding mathematical concepts. Students should work through examples, solve different types of questions and review the steps used to reach an answer."
      }
    ]
  },
  {
    "type": "p",
    "text": "Students can also use Maths formulas for Class 10 as a revision resource.",
    "segs": [
      {
        "text": "Students can also use"
      },
      {
        "text": "Maths formulas for Class 10",
        "href": "/MathsFormula/Maths-Formulas-For-Class-10"
      },
      {
        "text": " as a revision resource."
      }
    ]
  },
  {
    "type": "h3",
    "text": "2. Science",
    "segs": [
      {
        "text": "2. Science"
      }
    ]
  },
  {
    "type": "p",
    "text": "Science helps students understand the natural world through observation, experimentation and logical reasoning. It combines concepts from Physics, Chemistry and Biology.",
    "segs": [
      {
        "text": "Science helps students understand the natural world through observation, experimentation and logical reasoning. It combines concepts from Physics, Chemistry and Biology."
      }
    ]
  },
  {
    "type": "p",
    "text": "The main learning areas include:",
    "segs": [
      {
        "text": "The main learning areas include:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "Physics:"
        },
        {
          "text": " Understanding physical phenomena, forces, light, electricity and other scientific principles."
        }
      ],
      [
        {
          "text": "Chemistry:"
        },
        {
          "text": " Learning about substances, their properties, chemical reactions and changes in matter."
        }
      ],
      [
        {
          "text": "Biology:"
        },
        {
          "text": " Understanding living organisms, life processes, reproduction, heredity and the environment."
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "Science preparation should include conceptual learning, diagrams, numerical problems where relevant and practical activities. Students should understand how scientific principles work rather than simply memorise definitions.",
    "segs": [
      {
        "text": "Science preparation should include conceptual learning, diagrams, numerical problems where relevant and practical activities. Students should understand how scientific principles work rather than simply memorise definitions."
      }
    ]
  },
  {
    "type": "h3",
    "text": "3. Social Science",
    "segs": [
      {
        "text": "3. Social Science"
      }
    ]
  },
  {
    "type": "p",
    "text": "Social Science helps students understand society, history, geography, political systems and economic activities. It connects events, places, institutions and human activities to build a broader understanding of the world.",
    "segs": [
      {
        "text": "Social Science helps students understand society, history, geography, political systems and economic activities. It connects events, places, institutions and human activities to build a broader understanding of the world."
      }
    ]
  },
  {
    "type": "p",
    "text": "The subject includes four major learning areas:",
    "segs": [
      {
        "text": "The subject includes four major learning areas:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "History:"
        },
        {
          "text": " Studies important historical events, developments, societies and their influence on the present."
        }
      ],
      [
        {
          "text": "Geography:"
        },
        {
          "text": " Explores the relationship between people, places, natural resources, the environment and physical features."
        }
      ],
      [
        {
          "text": "Political Science:"
        },
        {
          "text": " Introduces democracy, government, political institutions, rights and responsibilities."
        }
      ],
      [
        {
          "text": "Economics:"
        },
        {
          "text": " Explains economic activities, development, resources, production, consumption and related concepts."
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "Students can improve their understanding by reading carefully, connecting related topics, practising map-based work where prescribed and revising important concepts regularly.",
    "segs": [
      {
        "text": "Students can improve their understanding by reading carefully, connecting related topics, practising map-based work where prescribed and revising important concepts regularly."
      }
    ]
  },
  {
    "type": "h3",
    "text": "4. English",
    "segs": [
      {
        "text": "4. English"
      }
    ]
  },
  {
    "type": "p",
    "text": "English develops reading, writing, language usage and communication skills. Students work with different types of texts and learn to understand, interpret and express ideas clearly.",
    "segs": [
      {
        "text": "English develops reading, writing, language usage and communication skills. Students work with different types of texts and learn to understand, interpret and express ideas clearly."
      }
    ]
  },
  {
    "type": "p",
    "text": "The main learning areas generally include:",
    "segs": [
      {
        "text": "The main learning areas generally include:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "Reading comprehension"
        }
      ],
      [
        {
          "text": "Writing and composition"
        }
      ],
      [
        {
          "text": "Grammar and language usage"
        }
      ],
      [
        {
          "text": "Literature and interpretation"
        }
      ],
      [
        {
          "text": "Vocabulary and communication"
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "Students should practise reading passages, improve their written expression and understand the themes and ideas presented in their prescribed literature.",
    "segs": [
      {
        "text": "Students should practise reading passages, improve their written expression and understand the themes and ideas presented in their prescribed literature."
      }
    ]
  },
  {
    "type": "h3",
    "text": "5. Hindi and Other Languages",
    "segs": [
      {
        "text": "5. Hindi and Other Languages"
      }
    ]
  },
  {
    "type": "p",
    "text": "Hindi and other language subjects help students develop reading, writing, comprehension and communication skills. The curriculum may include language rules, prescribed literature and different forms of written expression.",
    "segs": [
      {
        "text": "Hindi and other language subjects help students develop reading, writing, comprehension and communication skills. The curriculum may include language rules, prescribed literature and different forms of written expression."
      }
    ]
  },
  {
    "type": "p",
    "text": "The course selected by a student matters. For example, CBSE offers Hindi Course A and Hindi Course B as separate options. Students should follow the course prescribed by their school instead of using learning material intended for a different course.",
    "segs": [
      {
        "text": "The course selected by a student matters. For example, CBSE offers Hindi Course A and Hindi Course B as separate options. Students should follow the course prescribed by their school instead of using learning material intended for a different course."
      }
    ]
  },
  {
    "type": "p",
    "text": "Regular reading, writing practice, vocabulary building and revision can help students improve their language skills.",
    "segs": [
      {
        "text": "Regular reading, writing practice, vocabulary building and revision can help students improve their language skills."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Mathematics Basic vs Mathematics Standard",
    "segs": [
      {
        "text": "Mathematics Basic vs Mathematics Standard"
      }
    ]
  },
  {
    "type": "p",
    "text": "CBSE offers two Mathematics examination options: Mathematics Basic and Mathematics Standard.",
    "segs": [
      {
        "text": "CBSE offers two Mathematics examination options: "
      },
      {
        "text": "Mathematics Basic"
      },
      {
        "text": " and "
      },
      {
        "text": "Mathematics Standard"
      },
      {
        "text": "."
      }
    ]
  },
  {
    "type": "p",
    "text": "These options allow students to select an assessment level according to their mathematical preparation and future academic plans.",
    "segs": [
      {
        "text": "These options allow students to select an assessment level according to their mathematical preparation and future academic plans."
      }
    ]
  },
  {
    "type": "table",
    "rows": [
      [
        "Mathematics Basic",
        "Mathematics Standard"
      ],
      [
        "Intended for students who prefer a less demanding Mathematics board examination.",
        "Intended for students who want the standard-level Mathematics assessment."
      ],
      [
        "May suit students who do not plan to continue with the subject at a higher level.",
        "Generally intended for students considering further study of Mathematics."
      ]
    ]
  },
  {
    "type": "p",
    "text": "Students should not select an option only because one appears easier. They should consider their understanding of Mathematics, future subject choices and the eligibility rules applicable to their academic session.",
    "segs": [
      {
        "text": "Students should not select an option only because one appears easier. They should consider their understanding of Mathematics, future subject choices and the eligibility rules applicable to their academic session."
      }
    ]
  },
  {
    "type": "p",
    "text": "The rules governing the continuation of Mathematics after Class 10 can be subject to CBSE notifications. Students should confirm the latest requirements with their school before making their selection.",
    "segs": [
      {
        "text": "The rules governing the continuation of Mathematics after Class 10 can be subject to CBSE notifications. Students should confirm the latest requirements with their school before making their selection."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Optional Subjects and Skill-Based Learning",
    "segs": [
      {
        "text": "Optional Subjects and Skill-Based Learning"
      }
    ]
  },
  {
    "type": "p",
    "text": "Along with the main academic subjects, CBSE provides options that allow students to explore additional areas of learning.",
    "segs": [
      {
        "text": "Along with the main academic subjects, CBSE provides options that allow students to explore additional areas of learning."
      }
    ]
  },
  {
    "type": "p",
    "text": "Depending on the curriculum and the subjects offered by their school, these options may include:",
    "segs": [
      {
        "text": "Depending on the curriculum and the subjects offered by their school, these options may include:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "Computer Applications"
        }
      ],
      [
        {
          "text": "Home Science"
        }
      ],
      [
        {
          "text": "Painting"
        }
      ],
      [
        {
          "text": "Music"
        }
      ],
      [
        {
          "text": "National Cadet Corps (NCC)"
        }
      ],
      [
        {
          "text": "Elements of Business"
        }
      ],
      [
        {
          "text": "Elements of Book Keeping and Accountancy"
        }
      ],
      [
        {
          "text": "Skill-based and vocational subjects"
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "These subjects introduce students to different areas of knowledge and practical skills. They can also help students explore their interests beyond the main academic subjects.",
    "segs": [
      {
        "text": "These subjects introduce students to different areas of knowledge and practical skills. They can also help students explore their interests beyond the main academic subjects."
      }
    ]
  },
  {
    "type": "p",
    "text": "Not every school offers every elective. Students should check their school's approved subject options before choosing an additional subject.",
    "segs": [
      {
        "text": "Not every school offers every elective. Students should check their school's approved subject options before choosing an additional subject."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Internal Assessment in Class 10",
    "segs": [
      {
        "text": "Internal Assessment in Class 10"
      }
    ]
  },
  {
    "type": "p",
    "text": "Class 10 learning is not limited to written examinations. The CBSE curriculum also includes school-level assessment areas and activities that support a student's overall development.",
    "segs": [
      {
        "text": "Class 10 learning is not limited to written examinations. The CBSE curriculum also includes school-level assessment areas and activities that support a student's overall development."
      }
    ]
  },
  {
    "type": "p",
    "text": "These may include:",
    "segs": [
      {
        "text": "These may include:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "Health and Physical Education:"
        },
        {
          "text": " Activities that encourage fitness, physical participation and healthy habits."
        }
      ],
      [
        {
          "text": "Art Education:"
        },
        {
          "text": " Activities that develop creativity, artistic expression and appreciation."
        }
      ],
      [
        {
          "text": "Work Experience:"
        },
        {
          "text": " Learning activities that introduce practical skills and participation in structured tasks."
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "The nature and recording of these assessments depend on the applicable CBSE guidelines and the school's assessment process.",
    "segs": [
      {
        "text": "The nature and recording of these assessments depend on the applicable CBSE guidelines and the school's assessment process."
      }
    ]
  },
  {
    "type": "p",
    "text": "Students should participate in the activities prescribed by their school and complete assigned work within the given timelines. They should also check their school's instructions for assessment requirements.",
    "segs": [
      {
        "text": "Students should participate in the activities prescribed by their school and complete assigned work within the given timelines. They should also check their school's instructions for assessment requirements."
      }
    ]
  },
  {
    "type": "h2",
    "text": "How to Use the Class 10 Syllabus for Study Planning",
    "segs": [
      {
        "text": "How to Use the Class 10 Syllabus for Study Planning"
      }
    ]
  },
  {
    "type": "p",
    "text": "A syllabus becomes useful when students turn it into a practical study plan. Instead of trying to complete everything at once, divide the work into manageable steps.",
    "segs": [
      {
        "text": "A syllabus becomes useful when students turn it into a practical study plan. Instead of trying to complete everything at once, divide the work into manageable steps."
      }
    ]
  },
  {
    "type": "h3",
    "text": "1. Review all your subjects",
    "segs": [
      {
        "text": "1. Review all your subjects"
      }
    ]
  },
  {
    "type": "p",
    "text": "Start by listing every subject you are studying. Check the prescribed course and identify the main learning areas for each subject.",
    "segs": [
      {
        "text": "Start by listing every subject you are studying. Check the prescribed course and identify the main learning areas for each subject."
      }
    ]
  },
  {
    "type": "h3",
    "text": "2. Divide the syllabus into smaller sections",
    "segs": [
      {
        "text": "2. Divide the syllabus into smaller sections"
      }
    ]
  },
  {
    "type": "p",
    "text": "Break each subject into chapters, topics or units using the syllabus for your current academic session. This makes it easier to track what you have completed and what remains.",
    "segs": [
      {
        "text": "Break each subject into chapters, topics or units using the syllabus for your current academic session. This makes it easier to track what you have completed and what remains."
      }
    ]
  },
  {
    "type": "h3",
    "text": "3. Prepare a realistic study timetable",
    "segs": [
      {
        "text": "3. Prepare a realistic study timetable"
      }
    ]
  },
  {
    "type": "p",
    "text": "Allocate study time according to the subject, topic difficulty and your current understanding. Give additional practice time to topics that you find difficult.",
    "segs": [
      {
        "text": "Allocate study time according to the subject, topic difficulty and your current understanding. Give additional practice time to topics that you find difficult."
      }
    ]
  },
  {
    "type": "h3",
    "text": "4. Combine learning with practice",
    "segs": [
      {
        "text": "4. Combine learning with practice"
      }
    ]
  },
  {
    "type": "p",
    "text": "Read and understand a concept before attempting questions. For Mathematics and Science, practise relevant problems. For languages and Social Science, include reading, writing and revision activities.",
    "segs": [
      {
        "text": "Read and understand a concept before attempting questions. For Mathematics and Science, practise relevant problems. For languages and Social Science, include reading, writing and revision activities."
      }
    ]
  },
  {
    "type": "h3",
    "text": "5. Review your progress regularly",
    "segs": [
      {
        "text": "5. Review your progress regularly"
      }
    ]
  },
  {
    "type": "p",
    "text": "Keep a record of completed topics and mark the areas that need more attention. Revisit difficult concepts instead of leaving them until the examination period.",
    "segs": [
      {
        "text": "Keep a record of completed topics and mark the areas that need more attention. Revisit difficult concepts instead of leaving them until the examination period."
      }
    ]
  },
  {
    "type": "h3",
    "text": "6. Practise with suitable question papers",
    "segs": [
      {
        "text": "6. Practise with suitable question papers"
      }
    ]
  },
  {
    "type": "p",
    "text": "Use sample papers and previous question papers that match your prescribed academic session and subject. Review your answers to identify mistakes and improve time management.",
    "segs": [
      {
        "text": "Use sample papers and previous question papers that match your prescribed academic session and subject. Review your answers to identify mistakes and improve time management."
      }
    ]
  },
  {
    "type": "p",
    "text": "A consistent study routine helps students cover the syllabus without depending entirely on last-minute preparation.",
    "segs": [
      {
        "text": "A consistent study routine helps students cover the syllabus without depending entirely on last-minute preparation."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Class 10 Subject-Wise Syllabus and Study Resources",
    "segs": [
      {
        "text": "Class 10 Subject-Wise Syllabus and Study Resources"
      }
    ]
  },
  {
    "type": "p",
    "text": "Students often need more than a general syllabus overview. They may also need subject-specific explanations, revision materials, practice questions and academic support.",
    "segs": [
      {
        "text": "Students often need more than a general syllabus overview. They may also need subject-specific explanations, revision materials, practice questions and academic support."
      }
    ]
  },
  {
    "type": "p",
    "text": "Use the resources below to continue your preparation:",
    "segs": [
      {
        "text": "Use the resources below to continue your preparation:"
      }
    ]
  },
  {
    "type": "ul",
    "items": [
      [
        {
          "text": "CBSE Class 10 Mathematics study resources",
          "href": "/CBSE/Class-10-Math"
        }
      ],
      [
        {
          "text": "CBSE Class 10 Science study resources",
          "href": "/CBSE/Class-10-Science"
        }
      ],
      [
        {
          "text": "CBSE Class 10 Social Science study resources",
          "href": "/CBSE/Class-10-SocialScience"
        }
      ],
      [
        {
          "text": "CBSE Class 10 English study resources",
          "href": "/CBSE/Class-10-English"
        }
      ],
      [
        {
          "text": "CBSE Class 10 Hindi study resources",
          "href": "/CBSE/Class-10-Hindi"
        }
      ],
      [
        {
          "text": "Class 10 Mathematics formulas",
          "href": "/MathsFormula/Maths-Formulas-For-Class-10"
        }
      ],
      [
        {
          "text": "Class 10 Mathematics sample paper: Basic and Standard",
          "href": "/CBSE-Sample-Papers/CBSE-Class-10-Maths-Sample-Paper-Basic-and-Standard"
        }
      ],
      [
        {
          "text": "Class 10 practice quiz",
          "href": "/Online-Quiz/Certification-Quiz-For-Class-10"
        }
      ]
    ]
  },
  {
    "type": "p",
    "text": "For the exact syllabus of a particular academic session: Visit our [CBSE Class 10 syllabus for the current academic session]([INSERT THE URL OF YOUR EXISTING YEAR-WISE CLASS 10 SYLLABUS PAGE]). This page should be used for the latest chapter lists, subject-wise syllabus details, examination information and available syllabus documents.",
    "segs": [
      {
        "text": "For the exact syllabus of a particular academic session:"
      },
      {
        "text": " Visit our [CBSE Class 10 syllabus for the current academic session]([INSERT THE URL OF YOUR EXISTING YEAR-WISE CLASS 10 SYLLABUS PAGE]). This page should be used for the latest chapter lists, subject-wise syllabus details, examination information and available syllabus documents."
      }
    ]
  },
  {
    "type": "p",
    "text": "Students can also refer to the official CBSE Academic website for curriculum documents, subject requirements and official academic updates.",
    "segs": [
      {
        "text": "Students can also refer to the official"
      },
      {
        "text": "CBSE Academic website",
        "href": "https://cbseacademic.nic.in/"
      },
      {
        "text": " for curriculum documents, subject requirements and official academic updates."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Frequently Asked Questions About the CBSE Class 10 Syllabus",
    "segs": [
      {
        "text": "Frequently Asked Questions About the CBSE Class 10 Syllabus"
      }
    ]
  },
  {
    "type": "h3",
    "text": "1. What subjects are included in the CBSE Class 10 syllabus?",
    "segs": [
      {
        "text": "1. What subjects are included in the CBSE Class 10 syllabus?"
      }
    ]
  },
  {
    "type": "p",
    "text": "The curriculum includes languages, Mathematics, Science and Social Science, along with elective subjects and school-level assessment areas. The exact subject combination depends on the applicable CBSE scheme and the options available at the student's school.",
    "segs": [
      {
        "text": "The curriculum includes languages, Mathematics, Science and Social Science, along with elective subjects and school-level assessment areas. The exact subject combination depends on the applicable CBSE scheme and the options available at the student's school."
      }
    ]
  },
  {
    "type": "h3",
    "text": "2. What are the main subjects in CBSE Class 10?",
    "segs": [
      {
        "text": "2. What are the main subjects in CBSE Class 10?"
      }
    ]
  },
  {
    "type": "p",
    "text": "Mathematics, Science and Social Science are the main academic subjects. Students also study languages such as English and Hindi or other approved language options according to their subject combination.",
    "segs": [
      {
        "text": "Mathematics, Science and Social Science are the main academic subjects. Students also study languages such as English and Hindi or other approved language options according to their subject combination."
      }
    ]
  },
  {
    "type": "h3",
    "text": "3. What is the difference between Mathematics Basic and Mathematics Standard?",
    "segs": [
      {
        "text": "3. What is the difference between Mathematics Basic and Mathematics Standard?"
      }
    ]
  },
  {
    "type": "p",
    "text": "Mathematics Basic and Mathematics Standard are two CBSE examination options. They differ in the level of the board examination and may affect a student's later Mathematics choices. Students should check the current CBSE eligibility requirements and consult their school before selecting an option.",
    "segs": [
      {
        "text": "Mathematics Basic and Mathematics Standard are two CBSE examination options. They differ in the level of the board examination and may affect a student's later Mathematics choices. Students should check the current CBSE eligibility requirements and consult their school before selecting an option."
      }
    ]
  },
  {
    "type": "h3",
    "text": "4. What topics are covered in Class 10 Science?",
    "segs": [
      {
        "text": "4. What topics are covered in Class 10 Science?"
      }
    ]
  },
  {
    "type": "p",
    "text": "Class 10 Science draws on Physics, Chemistry and Biology. It develops an understanding of scientific principles, chemical processes, living systems, the environment and practical scientific work. Students should refer to the applicable academic-session syllabus for the exact chapters.",
    "segs": [
      {
        "text": "Class 10 Science draws on Physics, Chemistry and Biology. It develops an understanding of scientific principles, chemical processes, living systems, the environment and practical scientific work. Students should refer to the applicable academic-session syllabus for the exact chapters."
      }
    ]
  },
  {
    "type": "h3",
    "text": "5. Which areas are included in Class 10 Social Science?",
    "segs": [
      {
        "text": "5. Which areas are included in Class 10 Social Science?"
      }
    ]
  },
  {
    "type": "p",
    "text": "Social Science includes History, Geography, Political Science and Economics. These areas help students understand historical developments, geographical relationships, political institutions and economic activities.",
    "segs": [
      {
        "text": "Social Science includes History, Geography, Political Science and Economics. These areas help students understand historical developments, geographical relationships, political institutions and economic activities."
      }
    ]
  },
  {
    "type": "h3",
    "text": "6. Does the CBSE Class 10 syllabus change every year?",
    "segs": [
      {
        "text": "6. Does the CBSE Class 10 syllabus change every year?"
      }
    ]
  },
  {
    "type": "p",
    "text": "CBSE may revise subject requirements, chapters, assessment guidelines or examination-related details between academic sessions. Students should always check the syllabus and official instructions for the session in which they are appearing for the board examination.",
    "segs": [
      {
        "text": "CBSE may revise subject requirements, chapters, assessment guidelines or examination-related details between academic sessions. Students should always check the syllabus and official instructions for the session in which they are appearing for the board examination."
      }
    ]
  },
  {
    "type": "h3",
    "text": "7. Where can I find the latest CBSE Class 10 syllabus?",
    "segs": [
      {
        "text": "7. Where can I find the latest CBSE Class 10 syllabus?"
      }
    ]
  },
  {
    "type": "p",
    "text": "Students can check the relevant academic-session syllabus page on Learnosphere and the official CBSE Academic website. The year-wise syllabus should be used for exact chapters, subject-wise details, assessment information and available curriculum documents.",
    "segs": [
      {
        "text": "Students can check the relevant academic-session syllabus page on Learnosphere and the official CBSE Academic website. The year-wise syllabus should be used for exact chapters, subject-wise details, assessment information and available curriculum documents."
      }
    ]
  },
  {
    "type": "h3",
    "text": "8. How should students prepare for the Class 10 board examinations?",
    "segs": [
      {
        "text": "8. How should students prepare for the Class 10 board examinations?"
      }
    ]
  },
  {
    "type": "p",
    "text": "Students should understand their prescribed syllabus, follow a realistic timetable, study concepts regularly, practise subject-wise questions and review their mistakes. Sample papers and previous question papers can also help students become familiar with examination-style questions.",
    "segs": [
      {
        "text": "Students should understand their prescribed syllabus, follow a realistic timetable, study concepts regularly, practise subject-wise questions and review their mistakes. Sample papers and previous question papers can also help students become familiar with examination-style questions."
      }
    ]
  },
  {
    "type": "h2",
    "text": "Prepare for Class 10 with a Clear Study Plan",
    "segs": [
      {
        "text": "Prepare for Class 10 with a Clear Study Plan"
      }
    ]
  },
  {
    "type": "p",
    "text": "Understanding the CBSE Class 10 syllabus is the starting point for organised academic preparation. Students can use it to identify their subjects, plan their studies, track completed topics and focus on areas that need more practice.",
    "segs": [
      {
        "text": "Understanding the CBSE Class 10 syllabus is the starting point for organised academic preparation. Students can use it to identify their subjects, plan their studies, track completed topics and focus on areas that need more practice."
      }
    ]
  },
  {
    "type": "p",
    "text": "Along with regular self-study, subject-wise learning resources, practice questions and guidance from educators can help students strengthen their understanding. Learnosphere provides learning resources and academic support to help students work through their Class 10 subjects and prepare in a structured way.",
    "segs": [
      {
        "text": "Along with regular self-study, subject-wise learning resources, practice questions and guidance from educators can help students strengthen their understanding. Learnosphere provides learning resources and academic support to help students work through their Class 10 subjects and prepare in a structured way."
      }
    ]
  }
];

export default function PageContent() {
  return (
    <CbseSyllabusDocRenderer
      h1={H1_TEXT}
      blocks={CONTENT_BLOCKS}
      topSlot={<SyllabusVisitTracker page="CBSE_10th_Syllabus" classNum="10" />}
    />
  );
}
