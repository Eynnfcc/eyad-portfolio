/* ============================================================
   ALL PROJECTS LIVE HERE. To add one, copy a block, edit it, save.
   The home page, project page, skills section and "next project"
   links all update by themselves. Order here = order on the site.

   id        short name used in the web address (#/id), no spaces
   bg, ink   panel colour and text colour (keep strong contrast)
   image     optional screenshot, e.g. 'projects/my-app.jpg'
             (used when there is no drawing for the id in visuals.js)
   links     any of: github, linkedin, live
   ============================================================ */
const PROJECTS = [
  {
    id: 'football',
    title: 'Multi-Agent Football Intelligence Platform',
    field: 'AI agents',
    bg: '#0b6f3d', ink: '#ffffff',
    summary: 'Five AI agents pass a football question between them, from reading the request to writing the final report.',
    visualAlt: 'A football pitch where five agents pass the ball in order: Request, Scout, Extract, Recommend, Report.',
    problem: 'Recruitment questions need several kinds of work: understanding what a club is asking, finding sources, pulling out facts and weighing options. One prompt to one model handles all of that poorly.',
    built: 'A CrewAI system where each agent has a single job and hands its output to the next one. It searches the web, extracts structured data and produces a recommendation report through a Streamlit interface.',
    steps: [
      ['Request analysis', 'Finds the objective, the football entities and any constraints'],
      ['Scout', 'Searches for relevant sources with Tavily'],
      ['Data extraction', 'Turns web pages into structured facts with ScrapeGraph AI'],
      ['Recommendation', 'Compares the evidence and reasons about options'],
      ['Report', 'Writes a clear, structured answer for the user']
    ],
    stack: ['Python', 'CrewAI', 'LLMs', 'Tavily Search', 'ScrapeGraph AI', 'Streamlit'],
    links: {
      github: 'https://github.com/Eynnfcc/Multi-Agent-Football-intellegence-platform',
      linkedin: 'https://www.linkedin.com/posts/eyad-hassan-19738535a_artificialintelligence-ai-generativeai-activity-7491570252112351232-xJ2x'
    }
  },
  {
    id: 'complaints',
    title: 'Consumer Complaint Classification',
    field: 'Natural language processing',
    bg: '#ffb9d3', ink: '#1c0f16',
    summary: 'A fine-tuned RoBERTa model reads a financial complaint and sorts it into one of five categories.',
    visualAlt: 'Envelopes sorted into five slots: Credit card, Credit reporting, Debt collection, Mortgages and loans, Retail banking.',
    problem: 'Financial institutions receive large volumes of complaints. Sorting them by hand is slow, and two people may file the same complaint differently.',
    built: 'A full text-classification pipeline that compares SimpleRNN, LSTM and GRU networks with a fine-tuned RoBERTa transformer, then serves predictions in a Streamlit app.',
    steps: [
      ['Clean', 'Remove invalid rows, normalise the text and encode the labels'],
      ['Baselines', 'Train SimpleRNN, LSTM and GRU sequence models'],
      ['Fine-tune', 'Adapt RoBERTa to the complaint categories'],
      ['Evaluate', 'Check accuracy, precision, recall, F1-score and the confusion matrix'],
      ['Serve', 'Predict the category of a new complaint in Streamlit']
    ],
    stack: ['Python', 'RoBERTa', 'Hugging Face', 'PyTorch', 'TensorFlow / Keras', 'scikit-learn', 'Pandas', 'Streamlit'],
    links: {
      github: 'https://github.com/Eynnfcc/consumer-complaint-classification',
      linkedin: 'https://www.linkedin.com/posts/eyad-hassan-19738535a_artificialintelligence-machinelearning-nlp-activity-7489345068278046720-AA2l'
    }
  },
  {
    id: 'rag',
    title: 'Course RAG Assistant',
    field: 'Retrieval-augmented generation',
    bg: '#ffd52e', ink: '#1a1500',
    summary: 'Ask a question about your lectures and get an answer drawn from the course PDFs, not from guesswork.',
    visualAlt: 'Lecture pages with key passages highlighted, feeding into an answer card.',
    problem: 'Course material is spread over many PDFs, so finding one explanation takes too long. A general chatbot answers quickly but may not match what the lecturer taught.',
    built: 'A study assistant that searches the uploaded lectures by meaning, picks the most relevant passages and gives them to Gemini, so the answer stays tied to the course.',
    steps: [
      ['Load', 'Extract and clean text from the lecture PDFs'],
      ['Chunk', 'Split long documents into searchable passages'],
      ['Embed', 'Encode each passage with all-MiniLM-L6-v2'],
      ['Retrieve', 'Find the closest passages with FAISS'],
      ['Answer', 'Gemini responds using the retrieved context']
    ],
    stack: ['Python', 'LangChain', 'FAISS', 'Sentence Transformers', 'Gemini', 'Streamlit'],
    links: {
      github: 'https://github.com/Eynnfcc/Course-RAG-Assistant',
      linkedin: 'https://www.linkedin.com/posts/eyad-hassan-19738535a_artificialintelligence-machinelearning-datascience-activity-7488392429138681857-htAU'
    }
  },
  {
    id: 'road',
    title: 'Road Damage Detection',
    field: 'Computer vision',
    bg: '#2b2d32', ink: '#ffffff',
    summary: 'Upload a road photo and the model boxes the damage, names it and shows its confidence.',
    visualAlt: 'A road with a crack and a pothole, each marked by a detection box.',
    problem: 'Road inspection is mostly manual, which makes it slow, expensive and hard to scale.',
    built: 'Four YOLO models trained under the same configuration and compared on precision, recall, mAP, FPS and size. YOLOv8n gave the best balance and now powers a Streamlit app.',
    steps: [
      ['Prepare', 'Inspect the dataset and convert its labels to YOLO boxes'],
      ['Train', 'YOLOv8n, YOLOv8m, YOLO11n and YOLO26n with one shared setup'],
      ['Compare', 'Precision, recall, mAP@50, mAP@50-95, FPS and model size'],
      ['Select', 'YOLOv8n, for its accuracy, speed and small size'],
      ['Serve', 'Detect damage in uploaded images with Streamlit']
    ],
    stack: ['Python', 'YOLO', 'OpenCV', 'Pandas', 'Streamlit'],
    links: {
      github: 'https://github.com/Eynnfcc/RoadDamageYOLO',
      linkedin: 'https://www.linkedin.com/posts/eyad-hassan-19738535a_artificialintelligence-ai-computervision-activity-7490084565286469632-vYyu'
    }
  },
  {
    id: 'airbnb',
    title: 'European Airbnb Market Analysis',
    field: 'Data analytics',
    bg: '#ee7a70', ink: '#1d0705',
    summary: 'Nearly 52,000 listings across ten cities, cleaned in Python, queried in SQL and explored in Power BI.',
    visualAlt: 'Bar chart of average listing price by city, from Amsterdam at 573 euros to Athens at 152 euros.',
    problem: 'Listing data arrived as twenty separate files, one per city for weekdays and weekends, so markets could not be compared directly.',
    built: 'A Bronze, Silver, Gold pipeline that merges and cleans the files, SQL queries for the pricing questions, and a Power BI dashboard with DAX measures and filters for city, day type and room type.',
    steps: [
      ['Bronze', 'Bring in the twenty raw city files'],
      ['Silver', 'Tag city and day type, remove duplicates and combine'],
      ['Gold', 'Produce tables that are ready for analysis'],
      ['Query', 'Answer pricing questions in SQL'],
      ['Dashboard', 'Explore prices and satisfaction in Power BI']
    ],
    stack: ['Python', 'Pandas', 'SQL', 'Power BI', 'DAX'],
    gallery: [['projects/european-airbnb-dashboard.jpg', 'The Power BI dashboard: average price €279.88, median €211.34, average satisfaction 92.63.']],
    links: {
      github: 'https://github.com/Eynnfcc/European-Airbnb-Market-Analysis',
      linkedin: 'https://lnkd.in/p/dPH-TNGw'
    }
  }
];

/* Skills from the CV that are not tied to a project above */
const MORE_SKILLS = ['FastAPI', 'REST APIs', 'NumPy', 'Prompt engineering', 'Git', 'GitHub'];

const CERTIFICATES = [
  {
    title: 'AI Diploma, 170 hours', issuer: 'Instant Software Solutions',
    image: 'certificates/instant-ai-diploma.jpg',
    links: [['Completion certificate', 'certificates/Instant_AI_Diploma_170h.pdf'], ['Training certificate', 'certificates/Instant_AI_Diploma_170h_Training.pdf']]
  },
  {
    title: 'Building with the Claude API', issuer: 'Claude Academy',
    image: 'certificates/claude-academy-building-with-the-claude-api.jpg',
    links: [['Open badge', 'certificates/Claude_Academy_Building_with_the_Claude_API.pdf'], ['Verify', 'https://academy.claude.com/verify/e13a757dc9a0a1d28c21ddfd7e0ebe82']]
  },
  {
    title: 'AI Course', issuer: 'Microsoft Student Clubs, Nile University',
    image: 'certificates/microsoft-student-clubs-ai-course.jpg',
    links: [['Open certificate', 'certificates/microsoft-student-clubs-ai-course.jpg']]
  }
];
