import type { ReactNode } from "react";

type OpenEndedLesson = 21 | 25 | 28;
type ClueOption = { title: string; clues: [string, string, string, string, string, string] };
type LessonContent = {
  choicePrompt: string;
  focus: string;
  agreementTip: string;
  hook: string;
  models: { template: 1 | 2 | 5 | 6; text: string }[];
  options: ClueOption[];
};

// Keep the content fixed so Lesson 25 demonstrates changes in structure only.
const citySpendingModelContent = {
  position: "city governments should improve residents’ quality of life by funding affordable adult education.",
  reason: "practical job training can help unemployed residents qualify for stable jobs.",
  example: "a parent who has lost a retail job may want to apply for office work but lack basic computer skills. A city-funded evening course could teach the parent how to use spreadsheets, write professional emails, and prepare job applications. Evening classes would allow the parent to study while continuing to care for the family during the day.",
  outcome: "a wider range of job opportunities and a better chance of earning a reliable income",
};

export const openEndedWritingContent: Record<OpenEndedLesson, LessonContent> = {
  21: {
    choicePrompt: "Choose a Factor to Develop",
    focus: "factor contributing to longer life expectancies",
    agreementTip: "Connect to John’s point about public services or Lisa’s point about medical advances, then develop a specific contribution of your own.",
    hook: "life expectancies have expanded through several decades with improvement of technologies, healthcare ,and so on. However, sanitation, i believe, is the most contributed factor above all.",
    models: [
      { template: 1, text: "**I believe** improvements in public sanitation have contributed to longer life expectancies. **I agree with John’s point that** government services can prevent health problems. **I would add that** reliable water systems protect people during ordinary activities, such as cooking and drinking. **For example,** imagine a community where families previously collected water from a river that also received household waste. After the local government provides treated water and a separate sewage system, residents face fewer opportunities to consume contaminated water. Children can avoid some serious infections, and families spend less time caring for sick relatives. These improvements protect the whole community every day. **As a result,** fewer people may die from preventable illnesses, allowing more residents to live into old age." },
      { template: 2, text: "**I think** better public sanitation is an important reason people are living longer. **This is because** clean drinking water and proper waste disposal reduce exposure to harmful germs before people become ill. **For example,** imagine a town where families once depended on a river for drinking water. If untreated waste entered that river, many residents could become sick from using it. A new water treatment system and separate sewage pipes would help prevent this problem. Families could use safer water for drinking, preparing meals, and washing food. This protection would reach people who might otherwise struggle to afford medical treatment. **As a result,** fewer residents may suffer fatal infections, and more children may survive to adulthood and eventually old age." },
      { template: 6, text: "**life expectancies have expanded through several decades with improvement of technologies, healthcare ,and so on. However, sanitation, i believe, is the most contributed factor above all.** **This is because** safe water and proper waste disposal protect people from infections during everyday activities. **For example,** imagine a community that replaces contaminated river water with a reliable supply of treated water. Separate sewage pipes also keep household waste away from that supply. Families can then drink water and prepare food with less risk of becoming seriously ill. The benefits extend to children and adults throughout the community. **As a result,** fewer people may die from preventable infections, and more residents have the opportunity to reach old age." },
    ],
    options: [
      { title: "Advances in Medical Treatment", clues: [
        "Better treatment can help people survive illnesses that were once more difficult to manage.",
        "Medical research gives doctors more ways to diagnose and treat disease.",
        "Effective treatment can reduce complications and support longer-term recovery.",
        "A patient with a serious illness receives a treatment that was unavailable to an earlier generation.",
        "The patient’s condition improves enough for them to return home and continue normal activities.",
        "More people may survive serious illnesses and live for additional years."
      ] },
      { title: "Clean Water and Sanitation", clues: [
        "Safer water and waste disposal can prevent illnesses across a whole community.",
        "Contaminated water can expose many people to harmful germs.",
        "Separating drinking water from sewage reduces a repeated source of infection.",
        "A town installs water treatment facilities and separate sewage pipes.",
        "Families no longer need to drink from a river that receives household waste.",
        "Fewer preventable infections may lead to fewer early deaths."
      ] },
      { title: "Vaccination and Disease Prevention", clues: [
        "Access to vaccination can help prevent serious infectious diseases.",
        "Prevention can protect people before an illness develops.",
        "A vaccine’s benefits depend partly on making it available to the people who need it.",
        "A local program helps families receive recommended childhood vaccinations.",
        "Nearby clinics and clear information make it easier for families to participate.",
        "Fewer severe cases of vaccine-preventable diseases can help more children reach adulthood."
      ] },
      { title: "Earlier Diagnosis and Access to Care", clues: [
        "Accessible health services can help people receive appropriate care sooner.",
        "Long distances and high costs may delay medical attention.",
        "Earlier diagnosis can improve treatment options for some conditions.",
        "A community clinic opens near a neighborhood that previously had few medical services.",
        "A resident with a persistent problem can consult a professional instead of repeatedly postponing a visit.",
        "Timely care may prevent some conditions from becoming more serious."
      ] },
      { title: "Health Education and Daily Habits", clues: [
        "Better health education can help people reduce avoidable risks.",
        "People need understandable information to make informed daily choices.",
        "Public campaigns can explain the risks of smoking and the value of regular physical activity.",
        "A local program combines information about smoking with practical support for quitting.",
        "Participants receive ongoing help instead of only hearing a one-time warning.",
        "Reducing harmful habits may lower the risk of some illnesses over time."
      ] },
      { title: "More Reliable Nutrition and Food Safety", clues: [
        "Access to nutritious, safely stored food can support longer and healthier lives.",
        "Food shortages and unsafe food can cause serious health problems.",
        "Reliable food supplies and safe storage reduce risks that families may face repeatedly.",
        "A community improves food distribution and provides safe storage for perishable products.",
        "Families have more consistent access to nutritious food and less need to eat spoiled products.",
        "Fewer problems linked to malnutrition and unsafe food may help people live longer."
      ] },
    ],
  },
  25: {
    choicePrompt: "Choose a Strategy to Develop",
    focus: "strategy for improving residents’ quality of life",
    agreementTip: "Connect education, housing, or health services to Tom’s point; connect roads or public transportation to Matia’s point. Add your own explanation and example.",
    hook: "A city’s quality of life depends partly on whether its residents have opportunities to build a secure future.",
    models: [
      { template: 1, text: `**I believe** ${citySpendingModelContent.position} **I agree with Tom’s point that** education deserves government support. **I would add that** ${citySpendingModelContent.reason} **For example,** ${citySpendingModelContent.example} **As a result,** the parent could have ${citySpendingModelContent.outcome}.` },
      { template: 2, text: `**I think** ${citySpendingModelContent.position} **This is because** ${citySpendingModelContent.reason} **For example,** ${citySpendingModelContent.example} **As a result,** the parent could have ${citySpendingModelContent.outcome}.` },
      { template: 6, text: `**A city’s quality of life depends partly on whether its residents have opportunities to build a secure future.** **I believe** ${citySpendingModelContent.position} **This is because** ${citySpendingModelContent.reason} **For example,** ${citySpendingModelContent.example} **As a result,** the parent could have ${citySpendingModelContent.outcome}.` },
    ],
    options: [
      { title: "Safer Roads and Better Public Transportation", clues: [
        "Improve transportation so residents can reach important destinations safely and reliably.",
        "Long or unreliable journeys limit access to work, school, and services.",
        "Better bus routes and safer roads can make everyday travel easier.",
        "A city adds a frequent bus service between an outer neighborhood and a major employment area.",
        "A worker without a car can arrive on time without paying for a taxi or taking several buses.",
        "Residents gain access to more opportunities while spending less time and money traveling."
      ] },
      { title: "Education and Adult Job Training", clues: [
        "Fund affordable education that helps residents develop useful skills.",
        "A lack of qualifications can prevent people from obtaining stable employment.",
        "Flexible courses can reach adults who must also work or care for family members.",
        "A city offers evening classes in computer skills and job applications.",
        "An unemployed parent learns to use spreadsheets and prepares applications for office jobs.",
        "Residents may qualify for more positions and improve their financial stability."
      ] },
      { title: "Affordable and Safe Housing", clues: [
        "Help residents obtain stable housing at a manageable cost.",
        "High rents can leave families with little money for other essential needs.",
        "Stable homes also make it easier to maintain school and work routines.",
        "A city expands affordable rental housing near schools and public transportation.",
        "A family can remain in the same neighborhood instead of moving repeatedly to find cheaper rent.",
        "The family faces less financial pressure and greater stability in everyday life."
      ] },
      { title: "Accessible Health Services", clues: [
        "Make local health services easier for residents to use.",
        "Cost, distance, and limited opening hours can prevent people from seeking care.",
        "Community clinics can help residents address concerns without traveling far.",
        "A city opens an affordable clinic with evening appointments near a residential area.",
        "A worker can consult a professional after work instead of missing a full day’s pay.",
        "Residents can receive appropriate care more conveniently and with less disruption."
      ] },
      { title: "Parks and Shared Public Spaces", clues: [
        "Create safe public places where residents can relax, exercise, and meet others.",
        "Some neighborhoods have few affordable opportunities for recreation.",
        "Accessible public spaces can serve people of different ages and incomes.",
        "A city turns an unused lot into a park with paths, benches, and a playground.",
        "Parents can meet neighbors while children play, and older residents have a place to walk.",
        "Residents gain opportunities for recreation and stronger community connections."
      ] },
      { title: "Reliable Waste Collection and Cleaner Neighborhoods", clues: [
        "Improve waste collection and maintain clean shared spaces.",
        "Overflowing rubbish and poorly maintained streets make neighborhoods unpleasant to use.",
        "Convenient bins and reliable collection help residents dispose of waste properly.",
        "A city adds collection days and covered bins near a busy residential market.",
        "Rubbish no longer builds up on walking routes between homes, shops, and bus stops.",
        "Residents can use public spaces more comfortably and take greater pride in their neighborhood."
      ] },
    ],
  },
  28: {
    choicePrompt: "Choose an Impact to Develop",
    focus: "significant impact of online classes",
    agreementTip: "Connect access and flexibility to Jack’s point, or learning and interaction to Emily’s point. Explain a specific effect and why it matters.",
    hook: "A university classroom no longer has to be a physical room that every student can reach.",
    models: [
      { template: 1, text: "**I believe** the most significant impact of online classes is wider access to university education. **I agree with Jack’s point that** students can participate without traveling to campus. **I would add that** removing this distance barrier can make an otherwise impossible course available. **For example,** a student living in a rural town might want to study accounting, but the nearest university offering the subject may be several hours away. Moving could be too expensive, especially if the student also helps care for a family member. Online classes would allow the student to attend lectures, submit assignments, and speak with instructors from home. **As a result,** the student could work toward a qualification that would otherwise be out of reach." },
      { template: 2, text: "**I think** wider access to education is the most significant impact of online classes. **This is because** students can take university courses without having to move near a campus or spend hours commuting. **For example,** a student in a rural town may want to study accounting, but the nearest university offering that subject could be several hours away. Relocating might be unaffordable, and daily travel could interfere with family responsibilities. An online course would allow the student to attend lectures and submit assignments from home. The student could also ask questions during scheduled video meetings with the instructor. **As a result,** someone who might otherwise give up on university study could continue learning and work toward a useful qualification." },
      { template: 6, text: "**A university classroom no longer has to be a physical room that every student can reach.** **I believe** the most significant impact of online classes is the access they provide to people living far from campus. **This is because** attending remotely can remove the need to relocate or travel long distances. **For example,** a student in a rural town may want to study accounting while helping care for a family member. The nearest suitable university might be several hours away, making regular attendance unrealistic. Online classes would let the student join lectures, submit assignments, and meet instructors through video calls from home. **As a result,** the student could pursue a qualification without distance making university study impossible." },
    ],
    options: [
      { title: "Wider Access to University Education", clues: [
        "Online classes can make university courses available to students far from campus.",
        "Distance and relocation costs can prevent qualified students from attending in person.",
        "Remote participation removes the need to be physically present for every class.",
        "A student in a rural town enrolls in an online accounting course.",
        "The student can attend from home while continuing to help care for a family member.",
        "A qualification that was previously out of reach becomes a realistic possibility."
      ] },
      { title: "Greater Flexibility for Work and Family", clues: [
        "Flexible online courses can help students combine learning with other responsibilities.",
        "Commuting and fixed class times may conflict with work or caregiving.",
        "Recorded lessons can offer more control over study time when the course provides them.",
        "A working parent takes a course with recorded lectures and scheduled assignment deadlines.",
        "The parent studies after the children go to bed and reviews difficult sections again.",
        "The student may be able to continue education while meeting important responsibilities."
      ] },
      { title: "Fewer Personal Connections and Informal Discussions", clues: [
        "Online study can reduce informal interaction with classmates and instructors.",
        "Students may have fewer opportunities to talk before and after lessons.",
        "Casual conversations often help people ask questions and build study relationships.",
        "A first-year student attends lectures online and logs out immediately afterward.",
        "The student rarely meets classmates and finds it difficult to form a study group.",
        "Learning may feel more isolated, with fewer informal sources of support."
      ] },
      { title: "Unequal Access to Technology and Study Space", clues: [
        "Online classes can expose differences in students’ access to suitable learning conditions.",
        "Reliable internet, a usable device, and a quiet space are not available to everyone.",
        "Technical and household difficulties can interrupt participation even when a student is motivated.",
        "A student shares one computer with siblings and has an unstable internet connection.",
        "The student misses parts of live lessons and has trouble uploading assignments on time.",
        "Unequal learning conditions may lead to unequal opportunities to succeed."
      ] },
      { title: "A Greater Need for Self-Discipline", clues: [
        "Online study can make independent time management more important.",
        "Students may have fewer daily reminders and more distractions at home.",
        "Flexible access does not automatically lead to regular study habits.",
        "A student repeatedly postpones watching recorded lectures because there is no fixed meeting time.",
        "Several weeks of unfinished lessons accumulate just before an important assignment.",
        "Poor time management can reduce learning and increase pressure near deadlines."
      ] },
      { title: "Challenges to Academic Integrity", clues: [
        "Some online assessment formats can make independent work harder to verify.",
        "Unsupervised tasks may give students opportunities to copy answers or use unauthorized assistance.",
        "Submitting work completed by someone or something else reduces the student’s own practice.",
        "A student copies an online explanation into a take-home assignment instead of solving the problem.",
        "The student receives credit but cannot explain the reasoning when asked a follow-up question.",
        "Grades may become a less accurate sign of understanding, while important skills remain undeveloped."
      ] },
    ],
  },
};

const templateLabels = {
  1: "AGREEMENT + ADDITIONAL IDEA",
  2: "DIRECT ANSWER",
  5: "SITUATION FIRST",
  6: "HOOK FIRST",
};
const clueLabels = ["Main idea", "Reason", "Explanation", "Example", "Develop the example", "Result"];

function renderBoldExpressions(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, index) => part.startsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part);
}

export function OpenEndedStudentModels({ lesson }: { lesson: OpenEndedLesson }) {
  return <>{openEndedWritingContent[lesson].models.map(model => (
    <section className="writing-sample incorporating-lesson-sample" data-template={model.template} key={model.template}>
      <span>TEMPLATE {model.template} · {templateLabels[model.template]}</span>
      <p>{renderBoldExpressions(model.text)}</p>
    </section>
  ))}</>;
}

export function OpenEndedTeacherClues({ lesson }: { lesson: OpenEndedLesson }) {
  const content = openEndedWritingContent[lesson];
  return <>
    <div className="section-heading"><span>TEACHER CLUES</span><h3>{content.choicePrompt}</h3></div>
    <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues open-ended-clues">
      {content.options.map((option, index) => <article key={option.title}>
        <span>OPTION {index + 1}</span><h3>{option.title}</h3>
        <ul>{option.clues.map((clue, clueIndex) => <li key={clue}><strong>{clueLabels[clueIndex]}:</strong> {clue}</li>)}</ul>
      </article>)}
    </div>
    <section className="incorporating-note-section open-ended-template-guide">
      <span>{`TEMPLATES ${content.models.slice(0, -1).map(model => model.template).join(", ")} & ${content.models[content.models.length - 1].template}`}</span><h3>Develop the Chosen Idea</h3>
      <ul>
        <li><strong>1 · Agreement + additional idea:</strong> answer → connect to a classmate’s relevant point → add an explanation → specific example → result. {content.agreementTip}</li>
        <li><strong>2 · Direct answer:</strong> state the {content.focus} → explain why → example with details → result.</li>
        {content.models.some(model => model.template === 5) && <li><strong>5 · Situation first:</strong> describe a relevant situation → develop a specific example → explain the effect → answer the professor’s question in the conclusion.</li>}
        <li><strong>6 · Hook first:</strong> introduce the overall topic → state your answer → reason → example → result.</li>
      </ul>
      <p><strong>Hook for 6:</strong> {content.hook}</p>
      <p>Choose an option and develop it; other relevant ideas are also possible. A counterargument is not needed for these explanatory models. Start the hook with the lesson’s overall topic, then connect it naturally to the chosen idea.</p>
    </section>
  </>;
}
