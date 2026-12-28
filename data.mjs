export const person = {
  name: 'Ayush Agrawal',
  short: 'Ayush',
  email: 'aayush.2005sng@gmail.com',
  phone: '+917388434506',
  linkedin: 'https://www.linkedin.com/in/ayush-agrawaldev/',
  github: 'https://github.com/Ayushagrawal2005',
  resume: 'Ayush_Agrawal_Resume.pdf',
  aws: 'https://www.credly.com/go/HDTqkzvP',
};

export const skills = [
  ['Machine Learning', 'scikit-learn', 'XGBoost', 'TensorFlow & Keras'],
  ['Applied AI', 'Computer vision', 'OpenCV', 'NLP & LLMs'],
  ['Data Engineering', 'Python & SQL', 'pandas & NumPy', 'Data pipelines'],
  ['Web Development', 'React & Node.js', 'Flask & FastAPI', 'Docker'],
];

export const background = [
  {
    icon: 'code',
    title: 'Web Developer',
    caption: 'Nidhaan.in',
    copy: 'I worked remotely at Nidhaan.in from August to October 2024. I automated data entry with REST APIs and sped up page loads by compressing images and minifying CSS and JavaScript.',
  },
  {
    icon: 'school',
    title: 'B.Tech, CSE',
    caption: 'IILM University',
    copy: 'I’m studying Computer Science and Engineering in Greater Noida, with graduation expected in August 2028. My coursework covers algorithms, databases, networks, operating systems and software engineering.',
  },
  {
    icon: 'data',
    title: 'Data Engineering',
    caption: 'freeCodeCamp',
    copy: 'I completed Data Engineering with Python and AI in November 2026. I use pandas to clean and explore data, then turn the findings into charts and presentations with Matplotlib and Seaborn.',
  },
  {
    icon: 'cloud',
    title: 'Cloud Foundations',
    caption: 'AWS Academy',
    link: person.aws,
    copy: 'I earned the AWS Academy Graduate – Cloud Foundations credential in November 2025. My other training includes networking with Cisco Networking Academy and Python programming with Red Hat.',
  },
];

export const projects = [
  {
    slug: 'swasthya-connect',
    name: 'SwasthyaConnect',
    repo: 'Swasthya_connect',
    kind: 'clinic',
    screenshot: 'swasthya.jpg',
    alt: 'Swasthya Connect prototype showing the rural healthcare portal and its patient and health worker services.',
    live: 'https://swasthya-connect-snowy.vercel.app/',
    subtitle: 'Rural healthcare and telemedicine platform',
    category: 'Healthcare',
    stack: 'React & Node.js',
    intro:
      'I built a rural healthcare prototype that connects patients and ASHA workers with doctors, medical records, receiving facilities and ambulance coordinators.',
    chapters: [
      [
        'From a village visit to a video call',
        'An ASHA worker can register a patient, record vital signs and arrange a consultation with a doctor. I built the web application with React and Node.js and used WebRTC for the video call.',
      ],
      [
        'Deciding who needs attention first',
        'I built a Flask API that combines vital signs with symptoms extracted by a language model. An XGBoost model uses those inputs to help prioritize consultations. The doctor makes the clinical decisions.',
      ],
      [
        'Training and evaluation',
        'I combined UCI heart disease data with simulated triage cases in pandas. I used SMOTE to balance the training classes and compared random forest, gradient boosting and XGBoost on a stratified test set.',
        'I also tested triage consistency across English, Hindi and Marathi. The simulated cases let me explore the workflow. Clinical use would require separate validation with real patient populations.',
      ],
      [
        'A searchable medical history',
        'A doctor can look up past visits, prescriptions and lab reports in the patient’s electronic medical record. That gives the doctor context for the current consultation.',
      ],
      [
        'When a patient needs a referral',
        'An urgent referral triggers an alert to the receiving facility. Ambulance coordinators can check which vehicles are available and track dispatch requests from their dashboard.',
      ],
    ],
    steps: ['ASHA intake', 'Consultation', 'Referral', 'Dispatch'],
    note: {
      slug: 'rural-telemedicine',
      title: 'Where triage fits in rural care',
      topic: 'Applied machine learning',
      teaser: 'A priority score is one step between a village visit and a doctor’s decision.',
      sections: [
        [
          'Start with the handoff',
          'A rural patient may first meet an ASHA worker. A doctor needs to know what brought the patient in, how urgent the visit might be and what happened at previous appointments. In SwasthyaConnect, those questions shaped where I put the model.',
        ],
        [
          'Two kinds of input',
          'Vital signs are structured measurements. A symptom description is free text. I used a language model to extract symptoms and passed them alongside the vital signs to an XGBoost classifier through a Flask API.',
          'The output helps order consultations. A doctor still needs the video call, the patient’s history and the clinical context to decide what happens next.',
        ],
        [
          'Testing the boundaries',
          'I combined UCI heart disease data with simulated triage cases. Because some classes were less common, I used SMOTE on the training data and compared classifiers on a stratified test set.',
          'I also checked consistency across English, Hindi and Marathi. A useful test is to hold the symptoms and measurements steady while changing how a patient describes them. A change in priority then deserves a closer look.',
        ],
        [
          'After the consultation',
          'A priority score cannot arrange transport. If the doctor makes an urgent referral, the receiving facility needs a timely alert and the coordinator needs to see which ambulance is available. Those steps are part of the same platform.',
        ],
        [
          'What the data can tell us',
          'A test built partly from simulations can reveal problems in a prototype. Assessing clinical safety would require representative patient data, clinical review and validation in the settings where the system would be used.',
        ],
      ],
    },
  },
  {
    slug: 'scamintelli',
    name: 'ScamIntelli',
    repo: 'scamsheild',
    kind: 'scam',
    subtitle: 'Fraud detection API for text messages',
    category: 'NLP',
    stack: 'FastAPI & Docker',
    intro:
      'I built an API that classifies incoming messages as suspicious or legitimate. It combines the words in a message with clues about how urgently the sender wants someone to act.',
    chapters: [
      [
        'Reading the language of urgency',
        'A deadline can appear in a real reminder as easily as in a scam. I combined TF-IDF text features with urgency cues so the classifier could consider both the wording and the pressure to respond.',
      ],
      [
        'Comparing predictions',
        'I retrained a scikit-learn voting classifier on synthetic messages. I used stratified cross-validation to keep both scam and legitimate messages represented across the evaluation folds.',
      ],
      [
        'Starting the service',
        'The FastAPI service loads a saved model when it starts. If no model is available, the service attempts to train one. If training fails, it falls back to rules so the endpoint can still process messages.',
      ],
      [
        'A separate check for availability',
        'I configured Docker health checks to monitor the API. Whether the service responds and whether its classifications are useful are separate questions. The latter needs evaluation on representative messages.',
      ],
    ],
    steps: ['Message', 'Text features', 'Classifier', 'Prediction'],
    note: {
      slug: 'model-startup',
      title: 'What if the model won’t load?',
      topic: 'Model deployment',
      teaser: 'How a fraud detection API starts up with or without a saved classifier.',
      sections: [
        [
          'The file behind a prediction',
          'A running web server is only part of a machine learning service. To classify a text, the API also needs the trained model. In ScamIntelli, I had to decide what the service should do when it starts without that file.',
        ],
        [
          'Load, train or fall back',
          'The first path is to load an existing model. If there is no saved model, the service tries to train one at startup. If that training fails, a rule-based path can still check incoming messages.',
          'Those paths have different costs. Loading a saved model avoids training work. Training takes time, and a rule can only recognize patterns someone has explicitly described.',
        ],
        [
          'What the classifier sees',
          'I used TF-IDF to represent language and added features for urgency. A voting classifier combines predictions from multiple estimators. A rules-only response comes from a different process, even when the returned label looks the same.',
        ],
        [
          'Health and quality',
          'Docker health checks can detect a service that stops responding. They cannot tell whether a legitimate account reminder was flagged as fraud. For the model, I used stratified cross-validation on synthetic messages.',
        ],
        [
          'The next evaluation',
          'A useful next test would separate legitimate urgent alerts from attempts to pressure a recipient. Comparing both paths on the same examples would show where the fallback changes a decision.',
        ],
      ],
    },
  },
  {
    slug: 'bhaavai',
    name: 'BhaavAI',
    repo: 'AI_EMOTION_DETECTION',
    kind: 'face',
    subtitle: 'Facial expression classification',
    category: 'Computer vision',
    stack: 'TensorFlow & Flask',
    intro:
      'I fine-tuned an image classifier and built an API for analyzing facial expressions in uploaded photos and webcam frames.',
    chapters: [
      [
        'Learning from images',
        'I used TensorFlow and Keras to fine-tune an EfficientNet convolutional neural network. Image augmentation exposed the model to variations in its training images.',
      ],
      [
        'Handling uneven classes',
        'I used class weights to adjust how much each category contributed to the training loss. I also used early stopping to limit training when validation performance stopped improving.',
      ],
      [
        'Examining the mistakes',
        'I reviewed a confusion matrix and compared precision and recall for each expression. That let me distinguish a class the model often missed from one it predicted too freely.',
      ],
      [
        'From a photo to a prediction',
        'I developed a Flask API with OpenCV and DeepFace for photos and webcam feeds. Its labels describe visible facial expressions. A person’s internal emotional state cannot be established from a single image.',
      ],
    ],
    steps: ['Image', 'OpenCV', 'DeepFace', 'Expression'],
    note: {
      slug: 'expression-errors',
      title: 'Reading a confusion matrix',
      topic: 'Computer vision',
      teaser: 'Two questions that reveal which expressions a classifier mixes up.',
      sections: [
        [
          'Look at one class at a time',
          'For BhaavAI, I wanted to see which expression labels the model mixed up. An overall score compresses those mistakes into a single number. A confusion matrix lets me trace each kind of error.',
        ],
        [
          'Read across a row',
          'With actual labels on the rows and predictions on the columns, a row contains every example of one expression. The diagonal cell counts the ones the classifier recognized. The other cells show where its mistakes went.',
          'Divide that diagonal count by the row total to get recall. This answers how often the model found the expression when it was present in the labeled data.',
        ],
        [
          'Read down a column',
          'The column starts with the model’s predictions. Of all the images it assigned a particular label, how many had that label in the dataset? That fraction is precision.',
          'These two views can disagree. Predicting a label frequently can recover more examples while also introducing more false positives.',
        ],
        [
          'Training choices',
          'I fine-tuned EfficientNet with class weights, augmentation and early stopping. Comparing per-class errors is a way to assess the effects of those choices without letting the biggest category dominate the discussion.',
        ],
        [
          'Interpreting the output',
          'Even a correct classification means agreement with an image label. Facial movements alone do not establish what someone feels. That distinction matters when presenting a prediction from a webcam.',
        ],
      ],
    },
  },
  {
    slug: 'certify',
    name: 'CERTIFY',
    repo: 'CERTIFY',
    kind: 'cert',
    screenshot: 'certify.png',
    alt: 'CERTIFY landing page with a sample digital certificate and verification controls.',
    subtitle: 'Academic credential verification',
    category: 'Document AI',
    stack: 'Gemini & FastAPI',
    intro:
      'I integrated optical character recognition into a certificate review workflow so reviewers can compare a scan with a stored academic record without retyping student details.',
    chapters: [
      [
        'From a scan to a search',
        'Reviewing a certificate starts with finding the corresponding record. I used Google Gemini for optical character recognition inside a FastAPI service to extract the student’s name and roll number.',
      ],
      [
        'Checking the record',
        'Reviewers can compare the extracted fields with records in Firestore. This removes the manual transcription step and keeps the original scan available as the basis for review.',
      ],
      [
        'Why the distinction matters',
        'Reading a name correctly and establishing that a certificate is valid are different tasks. The extracted text helps a reviewer locate a record. A discrepancy still needs to be examined.',
      ],
    ],
    steps: ['Scan', 'Gemini OCR', 'Firestore', 'Review'],
    note: {
      slug: 'certificate-ocr',
      title: 'What OCR can verify',
      topic: 'Document AI',
      teaser: 'How to separate reading a scanned certificate from checking its contents.',
      sections: [
        [
          'A small step that takes time',
          'A reviewer with a scanned certificate has to find a matching record. Typing the student’s name and roll number into another system adds a chance to transpose digits or miss a character.',
        ],
        [
          'Reading the document',
          'In CERTIFY, I integrated Gemini into a FastAPI service for optical character recognition. The resulting name and roll number give the reviewer a starting point for a Firestore lookup.',
        ],
        [
          'Checking the source',
          'A legible document can contain inaccurate information. An authentic document can also be hard to read. The extraction and the record check answer different questions, so I keep them separate when describing what the application does.',
        ],
        [
          'When fields disagree',
          'Consider a scanned roll number where a letter looks like a digit. A mismatch might come from the scan, the extracted text or the stored record. Reviewing those side by side is more informative than treating every mismatch as evidence of fraud.',
        ],
        [
          'What to measure next',
          'I would evaluate field extraction and record matching separately. First, compare each extracted value with a human transcription. Then see whether those values lead a reviewer to the intended record.',
        ],
      ],
    },
  },
  {
    slug: 'codepilot-ai',
    name: 'CodePilot AI',
    repo: 'CODEPILOT_AI',
    kind: 'pilot',
    screenshot: 'copilot.png',
    alt: 'CodePilot AI landing page showing a project analysis and an MVP roadmap in a terminal.',
    subtitle: 'AI coding assistant for hackathon teams',
    category: 'Developer tools',
    stack: 'Next.js & FastAPI',
    intro:
      'I built a coding assistant that helps hackathon teams plan a prototype, work through implementation questions and debug code in the editor.',
    chapters: [
      [
        'From a brief to a build plan',
        'A hackathon brief can leave a team with too many directions to explore. CodePilot AI analyzes the problem statement and suggests a starting scope, a technology stack and a plan for a minimum viable product.',
      ],
      [
        'Code in context',
        'I built a syntax-highlighted editor in Next.js. A developer can ask for an explanation of the current file, get a code suggestion or investigate an error without leaving the editor.',
      ],
      [
        'Connecting the editor to the model',
        'I used Python and FastAPI to handle requests from the editor. The explanation endpoint accepts the file path and its contents, then passes that context to a language model.',
      ],
      [
        'Picking up a session',
        'I used Firebase Firestore to persist sessions and conversation history. A developer returning to a project can review earlier questions alongside the code.',
      ],
    ],
    steps: ['Editor', 'FastAPI', 'Language model', 'Explanation'],
    note: {
      slug: 'editor-context',
      title: 'What a coding assistant needs to see',
      topic: 'Developer tools',
      teaser: 'How the current file gives a language model context for a question about code.',
      sections: [
        [
          'A question with missing context',
          '“Why does this return an empty list?” makes sense to someone looking at a function. The same question in an empty chat gives a model very little to work with.',
        ],
        [
          'Start with the active file',
          'In CodePilot AI, the code explanation endpoint takes the file path and its contents. The path gives the file a place in the project, and the contents show the actual control flow.',
        ],
        [
          'Follow the request',
          'The editor sends a request to a FastAPI route. After checking the user’s identity, the route passes the file context to the explanation service. Keeping this work behind the API gives the editor a simple job. It supplies the code and displays the explanation.',
        ],
        [
          'Know what is still missing',
          'If another module builds the list or a remote service supplies the data, the current file may tell only part of the story. I would check the caller and a concrete input before trusting a proposed fix.',
        ],
      ],
    },
  },
];
