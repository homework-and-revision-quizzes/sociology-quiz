// Year 10 Sociology: 50-question knowledge check (Autumn 1 and Autumn 2)
// All the quiz CONTENT lives here. To make a new quiz, replace this file only.
// Each question: q = question text, o = the four options A-D, a = correct letter.

const QUIZ = {
  title: "Year 10 Sociology: 50-question knowledge check",
  subtitle: "Autumn 1: The Sociological Approach · Autumn 2: Research Methods",
  idMin: 101,
  idMax: 136,
  sections: [
    {
      term: "Autumn 1: The Sociological Approach",
      name: "A. What is sociology? Conflict and consensus",
      questions: [
        { q: "C. Wright Mills said sociologists need a 'sociological imagination'. What does this mean?", o: ["Stepping back to see the big picture and leaving individual lives out", "Using creative ideas where there is no evidence available", "Imagining what life would be like in a completely different society", "Seeing how a person's private troubles are linked to public issues in society"], a: "D" },
        { q: "Which of these is a public issue rather than a personal trouble?", o: ["One in five young people in a town are out of work after its main employer closes", "A student misses a job interview because they overslept", "A teenager argues with a parent about getting a Saturday job", "A worker is sacked for being rude to customers"], a: "A" },
        { q: "Why is Auguste Comte important in the history of sociology?", o: ["He showed that labels change how people behave", "He named the subject and argued society could be studied scientifically", "He proved that society is held together by religion", "He wrote the first study of capitalism and social class"], a: "B" },
        { q: "Which statement best describes a conflict perspective?", o: ["Most people in society are unhappy or angry", "Wars and riots are the main things sociologists should study", "People in society disagree about nearly everything", "Society is made up of groups whose interests are opposed"], a: "D" },
      ],
    },
    {
      term: "Autumn 1: The Sociological Approach",
      name: "B. Durkheim and functionalism",
      questions: [
        { q: "Which of these would Durkheim call a social fact?", o: ["One pupil's reason for staying at home on a Monday", "A head teacher's opinion about why pupils miss school", "A parent's decision to take a child on holiday in term time", "The absence rate in a school staying almost the same year after year"], a: "D" },
        { q: "What do functionalists mean by value consensus?", o: ["A belief that every person has equal value", "The ruling class persuading workers to accept its ideas", "Broad agreement across society about what is right and important", "A decision reached when the majority vote for it"], a: "C" },
        { q: "Durkheim compared society to a body. Which criticism of this comparison would a conflict theorist make?", o: ["Society is much larger and more complicated than a body", "Not every society has the same institutions", "Organs cannot have opposed interests, but groups in society can", "A body grows old and dies, but societies carry on"], a: "C" },
        { q: "Which finding would most challenge the functionalist claim that Britain is a meritocracy?", o: ["People who train for longer, such as doctors, are usually paid more than other workers", "Some people who were born into poor families go on to become very wealthy in later life", "Pupils who attend the same school leave with very different sets of exam grades", "People educated at private schools hold a far larger share of top jobs than their numbers would predict"], a: "D" },
        { q: "Which statement about schools would a functionalist make?", o: ["Schools steer girls and boys towards different subjects and careers", "Schools pass on shared values and sort people into the roles that suit their abilities", "Schools teach working-class pupils to accept low-paid work without complaint", "What matters in school is how teachers and pupils see and label each other"], a: "B" },
      ],
    },
    {
      term: "Autumn 1: The Sociological Approach",
      name: "C. Marx and Marxism",
      questions: [
        { q: "For Marx, what makes someone a member of the bourgeoisie?", o: ["They earn a high income", "They own the means of production", "They hold a position in government", "They have a professional, middle-class job"], a: "B" },
        { q: "A footballer is paid £200,000 a week by his club. How would Marx classify him, and why?", o: ["Bourgeoisie, because he is far richer than most people", "Bourgeoisie, because he has fame and status", "Proletariat, because he sells his labour and does not own the club", "Neither, because sport is not part of the economy"], a: "C" },
        { q: "What did Marx mean by exploitation?", o: ["Owners keep part of the value that workers' labour creates, however well they treat them", "Workers are paid less than the legal minimum, so the owner is breaking the law", "Workers are made to work very long hours with few breaks or holidays", "Owners treat their workers cruelly or unfairly, for example by shouting at them"], a: "A" },
        { q: "Which of these belongs to the infrastructure (the economic base) rather than the superstructure?", o: ["The religious beliefs and values people hold", "The factories and machines used to produce goods", "The schools and colleges that educate children", "The courts and the legal system that punish crime"], a: "B" },
        { q: "A warehouse worker says: 'My boss deserves his millions. Anyone can get rich if they work hard enough.' What would a Marxist call this?", o: ["False consciousness", "Value consensus", "Social mobility", "Class conflict"], a: "A" },
      ],
    },
    {
      term: "Autumn 1: The Sociological Approach",
      name: "D. Weber and interactionism",
      questions: [
        { q: "How does Weber's work on the Protestant work ethic challenge Marx?", o: ["It suggests religion always keeps workers in their place", "It suggests ideas and values, not only economic class, can change society", "It suggests capitalism began much earlier than Marx thought", "It suggests workers in Protestant countries were not exploited"], a: "B" },
        { q: "Staff follow a head teacher's instructions because of the post she holds and the rules that go with it. Which of Weber's types of authority is this?", o: ["Legal (bureaucratic) authority", "Rationalisation", "Traditional authority", "Charismatic authority"], a: "A" },
        { q: "Which statement would Weber accept but Marx reject?", o: ["Owners and workers have interests that are opposed, and this is the main cause of change", "Everyone who works for a wage belongs to one class with the same interests", "Workers are divided from one another by qualifications, skills, status and power", "Capitalism will be overthrown once workers see their true position in society"], a: "C" },
        { q: "Which research question would an interactionist be most likely to ask?", o: ["How does the education system keep the class structure in place?", "How do the labels teachers use affect the way pupils see themselves?", "Why do girls get better GCSE results than boys across the country?", "What functions does education perform for society as a whole?"], a: "B" },
        { q: "After a pupil is excluded once, staff and pupils see everything he does through that one label and overlook everything else about him. What is this called?", o: ["Self-fulfilling prophecy", "Negotiation", "Self-concept", "Master status"], a: "D" },
      ],
    },
    {
      term: "Autumn 1: The Sociological Approach",
      name: "E. Feminism",
      questions: [
        { q: "Which statement best separates feminism from Marxism?", o: ["Feminists study small-scale interaction; Marxists study whole societies", "Feminists want to change society; Marxists only want to describe it", "Feminists are a consensus perspective; Marxists are a conflict perspective", "Feminists see the main division in society as gender; Marxists see it as class"], a: "D" },
        { q: "A woman chooses to stay at home full time. Which response is the radical feminist one?", o: ["It is good for society, because traditional families bring up children best", "Her choice is not really free, because patriarchy shapes what women come to want", "It is fine as long as she had the same opportunities and legal rights as a man", "Her unpaid work mainly benefits employers, who get workers cared for at no cost"], a: "B" },
        { q: "Why did feminists criticise early sociology?", o: ["It spent too much time on the family and not enough on work", "It was mostly written by men about men, and treated their lives as everyone's", "It used too many interviews and not enough statistics", "It claimed that women and men were already equal in law"], a: "B" },
      ],
    },
    {
      term: "Autumn 1: The Sociological Approach",
      name: "F. The New Right",
      questions: [
        { q: "What does the New Right mean by a 'culture of dependency'?", o: ["Workers depend on owners because they have nothing to sell but their labour", "Poor countries rely on aid from richer countries", "Children depend on their parents for longer than in the past", "Welfare benefits lead some people to rely on the state rather than on work"], a: "D" },
        { q: "Which is a criticism of Charles Murray's idea of an underclass?", o: ["It ignores the part that family life plays in bringing up children", "It blames the poor for poverty and ignores causes such as unemployment and low pay", "It claims that everyone in Britain has an equal chance of success", "It pays too much attention to the way wealth is shared out"], a: "B" },
        { q: "Which of these is an example of marketisation?", o: ["A local council running all the schools in its area", "Schools teaching pupils how to manage money", "The government raising taxes to pay for more teachers", "Universities charging fees and competing with each other for students"], a: "D" },
      ],
    },
    {
      term: "Autumn 2: Research Methods",
      name: "G. Designing research: aims, science and key ideas",
      questions: [
        { q: "Which of these is a hypothesis rather than an aim?", o: ["Pupils who eat breakfast score higher in tests than pupils who do not", "What do pupils eat before they come to school?", "To find out how pupils feel about school breakfast clubs", "To explore the reasons why some pupils skip breakfast"], a: "A" },
        { q: "A researcher tries her questionnaire on ten people first and finds that two questions confuse them. What has she carried out?", o: ["A case study", "A longitudinal study", "A pilot study", "A peer review"], a: "C" },
        { q: "Which researcher is working in an interpretivist way?", o: ["One who spends months talking with young carers to understand what caring means to them", "One who compares official statistics on young carers across ten years", "One who counts how many young carers there are in each region", "One who tests whether young carers get lower exam grades than other pupils"], a: "A" },
        { q: "A questionnaire gives the same results every time it is repeated, but many people do not answer it truthfully. How should the data be described?", o: ["Reliable but not valid", "Valid but not reliable", "Neither valid nor reliable", "Both valid and reliable"], a: "A" },
        { q: "Why do positivists prefer quantitative data?", o: ["It shows the meanings people give to their own actions", "It is cheaper to collect than any other kind of data", "It is always more truthful than what people say in interviews", "It can be measured and compared to look for patterns and causes"], a: "D" },
      ],
    },
    {
      term: "Autumn 2: Research Methods",
      name: "H. Experiments",
      questions: [
        { q: "What is the main ethical criticism of Milgram's obedience experiment?", o: ["It took place in a laboratory at a university, so the results tell us nothing about real life", "The learner was badly hurt by the electric shocks and was not given any medical help", "Participants were deceived, so they could not give informed consent, and some were distressed", "Participants were paid to take part, so they felt forced to carry on to the end of the study"], a: "C" },
        { q: "Zimbardo's Stanford Prison Experiment was planned to last two weeks. What happened?", o: ["It was extended to a month because the results were so useful", "It was stopped on the first day because nobody would act as a guard", "It ran for two weeks, but the results were never published", "It was stopped after six days because of how the 'guards' treated the 'prisoners'"], a: "D" },
        { q: "Why might the findings of a laboratory experiment lack validity?", o: ["People may not behave as they normally would in an artificial situation", "The researcher cannot control any of the variables", "Experiments can only produce qualitative data", "It is hard for another researcher to repeat the experiment"], a: "A" },
      ],
    },
    {
      term: "Autumn 2: Research Methods",
      name: "I. Surveys and questionnaires",
      questions: [
        { q: "A researcher needs to compare the answers of 2,000 people quickly. Which type of question should she mainly use, and why?", o: ["Open questions, because the answers can be counted and compared", "Closed questions, because people can explain what they mean", "Closed questions, because the answers can be counted and compared", "Open questions, because people can explain what they mean"], a: "C" },
        { q: "1,000 questionnaires are posted out and 150 come back. Why does this matter?", o: ["The people who replied may not be typical of the whole sample", "150 answers are too few to add up accurately", "The questions must have been too difficult", "The questionnaire can no longer be repeated"], a: "A" },
        { q: "Why is a survey often described as a 'snapshot'?", o: ["It uses photographs of people as one of its main sources of evidence", "It only asks a small number of questions, so it gives a small picture", "It shows what people said at one moment, so it cannot show change over time", "It is finished more quickly than any other method a sociologist can use"], a: "C" },
      ],
    },
    {
      term: "Autumn 2: Research Methods",
      name: "J. Interviews",
      questions: [
        { q: "What is the strongest reason for choosing unstructured interviews?", o: ["People can explain things in their own words, which gives detailed and valid data", "The answers are easy to turn into statistics", "Every person is asked the same questions in the same order", "A large number of people can be interviewed in a short time"], a: "A" },
        { q: "In interviews about bullying, pupils give different answers to a teacher than they give to a researcher their own age. What does this show?", o: ["The observer effect", "The halo effect", "Interviewer bias", "A low response rate"], a: "C" },
        { q: "Why are structured interviews more reliable than unstructured interviews?", o: ["The interviewer is free to follow up any interesting answers in more depth", "People are more likely to tell the truth to an interviewer they have met", "The same questions are asked in the same way, so the research can be repeated", "They take much longer to carry out, so the interviewer gets to know people"], a: "C" },
      ],
    },
    {
      term: "Autumn 2: Research Methods",
      name: "K. Observation",
      questions: [
        { q: "James Patrick joined a Glasgow gang without telling its members he was a researcher. Which method is this?", o: ["Covert participant observation", "Overt non-participant observation", "Overt participant observation", "Covert non-participant observation"], a: "A" },
        { q: "What is the main ethical problem with covert observation?", o: ["The people being studied may change their behaviour", "The people being studied cannot give informed consent", "The researcher has to take notes in secret", "The research takes a long time to complete"], a: "B" },
        { q: "A class behaves much better than usual while an inspector sits at the back taking notes. What is this an example of?", o: ["The halo effect", "Interviewer bias", "The observer effect", "A self-fulfilling prophecy"], a: "C" },
        { q: "An observer already thinks one pupil is 'a good student', and so records that pupil's unclear behaviour as positive. What is this called?", o: ["The horn effect", "Attrition", "The observer effect", "The halo effect"], a: "D" },
      ],
    },
    {
      term: "Autumn 2: Research Methods",
      name: "L. Ethnography and case studies",
      questions: [
        { q: "William Whyte called the neighbourhood he studied 'Cornerville', which was not its real name. Why?", o: ["To protect the identity of the people who lived there", "Because he never found out its real name", "To make the book easier to sell", "Because the study was carried out covertly"], a: "A" },
        { q: "Margaret Mead's 'Coming of Age in Samoa' (1928) is best described as which kind of research?", o: ["A longitudinal survey", "A postal questionnaire", "A laboratory experiment", "Ethnography"], a: "D" },
        { q: "A researcher studying one school uses observation, interviews and exam results together to check her findings against each other. What is this called?", o: ["A pilot study", "Triangulation", "Generalisation", "Sampling"], a: "B" },
        { q: "A researcher needs a head teacher's permission before she can study pupils in a school. What is the head teacher acting as?", o: ["A gatekeeper", "A cohort", "A participant observer", "A respondent"], a: "A" },
      ],
    },
    {
      term: "Autumn 2: Research Methods",
      name: "M. Longitudinal studies",
      questions: [
        { q: "What can a longitudinal study show that a one-off survey cannot?", o: ["What a large number of people think at one moment", "How people behave when they do not know they are watched", "How the lives of the same people change over time", "What caused the results of an experiment"], a: "C" },
        { q: "Some of the children filmed for 'Seven Up!' in 1964 refused to take part in later programmes. What is this problem called?", o: ["Triangulation", "Attrition", "The observer effect", "Interviewer bias"], a: "B" },
        { q: "Why is it hard to generalise from 'Seven Up!'?", o: ["It began in 1964, which is too long ago for it to tell us anything about people's lives", "It followed only 14 children, chosen by the programme makers, and only four were girls", "It only collected quantitative data, so we do not know what the children thought", "The children did not know they were being filmed, so they could not give consent"], a: "B" },
      ],
    },
  ],
};
