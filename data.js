const RESEARCH_STEPS = [
  {
    id: "devils-advocate",
    stepNumber: "DA",
    title: "Devil's Advocate, Critical Review & Integrity Verification",
    description:
      "Stress-test hypotheses, generate counter-arguments, detect bias/flaws, check post-publication peer review & retractions, and verify journal legitimacy before citing or submitting.",
    isDevil: true,
    items: [
      {
        name: "Debatly",
        url: "https://www.debatly.com/",
        desc: "Multi-perspective AI debate arena that cross-examines your thesis with opposing personas and ranks vulnerabilities.",
        source: "new",
        isDevil: true
      },
      {
        name: "Devil's Advocate Tech",
        url: "https://devilsadvocate.tech/",
        desc: "Dedicated AI Devil's Advocate workspace for challenging assumptions, arguments, and blind spots.",
        source: "new",
        isDevil: true
      },
      {
        name: "HyperWrite Devil's Advocate",
        url: "https://www.hyperwriteai.com/",
        desc: "Generates structured counter-arguments against your thesis or draft to strengthen academic defense.",
        source: "new",
        isDevil: true
      },
      {
        name: "Decira",
        url: "https://www.decira.ai/",
        desc: "Systematic anti-confirmation-bias tool that argues against your preferred hypothesis or research decision.",
        source: "new",
        isDevil: true
      },
      {
        name: "Kialo",
        url: "https://www.kialo.com/",
        desc: "Visual pro/con argument mapping tree for structuring complex debates and evaluating competing claims.",
        source: "new",
        isDevil: true
      },
      {
        name: "PubPeer",
        url: "https://pubpeer.com/",
        desc: "Post-publication peer review platform flagging statistical errors, image duplication, and methodological flaws.",
        source: "new",
        isDevil: true
      },
      {
        name: "Retraction Watch",
        url: "https://retractionwatch.com/",
        desc: "Database & tracker for retracted scientific papers—verify a paper hasn't been retracted before citing it.",
        source: "new",
        isDevil: true
      },
      {
        name: "Think. Check. Submit.",
        url: "https://thinkchecksubmit.org/",
        desc: "Pre-submission checklist to detect predatory publishers and verify trusted academic journals.",
        source: "new",
        isDevil: true
      },
      {
        name: "SCImago Journal Rank (SJR)",
        url: "https://www.scimagojr.com/",
        desc: "Verify journal Q1–Q4 quartiles, H-index, and scientific influence before choosing a publication venue.",
        source: "new",
        isDevil: true
      },
      {
        name: "Scite.ai - Smart Citations",
        url: "https://scite.ai/",
        desc: "AI citation check showing whether subsequent papers support, mention, or contrast/dispute a claim.",
        source: "ssw",
        isDevil: true
      }
    ]
  },
  {
    id: "discovery",
    stepNumber: "01",
    title: "Topic Discovery & AI Literature Search",
    description: "Explore research gaps, search academic databases, and get AI-synthesized answers backed by peer-reviewed papers.",
    items: [
      {
        name: "Google Scholar",
        url: "https://scholar.google.com/",
        desc: "Core academic search engine across journals, conferences, theses, and preprints.",
        source: "ssw"
      },
      {
        name: "Semantic Scholar",
        url: "https://www.semanticscholar.org/",
        desc: "AI-powered scientific search with TL;DR summaries and citation intent.",
        source: "ssw"
      },
      {
        name: "Perplexity AI",
        url: "https://www.perplexity.ai/",
        desc: "Real-time AI answer engine with inline web and academic source citations.",
        source: "new"
      },
      {
        name: "Stanford STORM",
        url: "https://storm.genie.stanford.edu/",
        desc: "Multi-perspective AI research assistant that simulates expert interviews to build cited topic reports.",
        source: "new",
        isDevil: true
      },
      {
        name: "Elicit - AI Research Assistant",
        url: "https://elicit.com/",
        desc: "Automated literature search, claim extraction, and structured comparison tables.",
        source: "ssw"
      },
      {
        name: "Consensus AI Search",
        url: "https://consensus.app/search/",
        desc: "Evidence-based AI search showing consensus meters across scientific studies.",
        source: "ssw",
        isDevil: true
      },
      {
        name: "SciSpace (Typeset.io)",
        url: "https://scispace.com/",
        desc: "AI literature discovery and instant explanation of dense equations and tables.",
        source: "ssw"
      },
      {
        name: "OpenAlex",
        url: "https://openalex.org/",
        desc: "Fully open catalog of global scholarly works, authors, venues, and citation graphs.",
        source: "new"
      },
      {
        name: "Keenious",
        url: "https://keenious.com/",
        desc: "Recommends relevant papers directly from your draft paragraph or abstract.",
        source: "ssw"
      },
      {
        name: "arxiv-sanity-lite",
        url: "https://arxiv-sanity-lite.com/",
        desc: "Discover, filter, and track trending AI/ML arXiv preprints.",
        source: "ssw"
      },
      {
        name: "alphaXiv",
        url: "https://www.alphaxiv.org/",
        desc: "Interactive arXiv reading hub with AI chat and open community peer discussion threads.",
        source: "new",
        isDevil: true
      },
      {
        name: "Open Knowledge Maps",
        url: "https://openknowledgemaps.org/",
        desc: "Visual topic map clustering key areas and foundational papers.",
        source: "ssw"
      },
      {
        name: "Carrot2 Search Clustering",
        url: "https://search.carrot2.org/#/search/web",
        desc: "Organizes search results into semantic topic clusters.",
        source: "ssw"
      },
      {
        name: "IEEE Xplore Communications",
        url: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=9739",
        desc: "Recent technical communications and peer-reviewed engineering papers on IEEE Xplore.",
        source: "ssw"
      }
    ]
  },
  {
    id: "citation-mapping",
    stepNumber: "02",
    title: "Citation Mapping & Literature Network",
    description: "Trace foundational and follow-up works from seed papers to ensure you don't miss crucial prior or opposing studies.",
    items: [
      {
        name: "Connected Papers",
        url: "https://www.connectedpapers.com/",
        desc: "Visual similarity graph of prior and derivative papers around a seed paper.",
        source: "ssw"
      },
      {
        name: "ResearchRabbit",
        url: "https://www.researchrabbit.ai/",
        desc: "Interactive paper collections with citation network exploration and new-paper alerts.",
        source: "ssw"
      },
      {
        name: "Litmaps",
        url: "https://www.litmaps.com/",
        desc: "Literature review mapping over time to spot missing citations and emerging trends.",
        source: "ssw"
      },
      {
        name: "Inciteful",
        url: "https://inciteful.xyz/",
        desc: "Builds citation networks to uncover key bridging papers and top authors.",
        source: "ssw"
      },
      {
        name: "Citation Gecko",
        url: "https://citationgecko.azurewebsites.net/",
        desc: "Visualizes citation relationships starting from a small set of seed papers.",
        source: "ssw"
      }
    ]
  },
  {
    id: "repositories",
    stepNumber: "03",
    title: "Free Papers, Theses, Preprints & Datasets",
    description: "Access open-access journals, university thesis repositories, benchmark datasets, and reproducible artifacts.",
    items: [
      {
        name: "Papers With Code",
        url: "https://paperswithcode.com/",
        desc: "ML papers paired with official GitHub implementations, datasets, and SOTA leaderboards.",
        source: "ssw"
      },
      {
        name: "OSF (Open Science Framework)",
        url: "https://osf.io/",
        desc: "Pre-registration, open datasets, and reproducible research collaboration.",
        source: "new"
      },
      {
        name: "Academic Torrents",
        url: "http://academictorrents.com/",
        desc: "Distributed sharing for large scientific datasets and research corpora.",
        source: "ssw"
      },
      {
        name: "CORE",
        url: "https://core.ac.uk/",
        desc: "Aggregates millions of open-access research papers from repositories worldwide.",
        source: "ssw"
      },
      {
        name: "DOAJ - Directory of OA Journals",
        url: "https://doaj.org/",
        desc: "Vetted directory of peer-reviewed open-access journals.",
        source: "ssw"
      },
      {
        name: "Unpaywall",
        url: "https://unpaywall.org/",
        desc: "Finds legal open-access PDF versions of paywalled scholarly articles.",
        source: "ssw"
      },
      {
        name: "Open Access Button",
        url: "https://openaccessbutton.org/",
        desc: "Search and request free copies of academic articles.",
        source: "ssw"
      },
      {
        name: "PaperPanda",
        url: "https://paperpanda.app/",
        desc: "Browser extension to locate one-click open-access PDFs.",
        source: "ssw"
      },
      {
        name: "OA.mg",
        url: "https://oa.mg/",
        desc: "Open-access scholarly paper search engine.",
        source: "ssw"
      },
      {
        name: "ProQuest Database",
        url: "https://www.proquest.com/",
        desc: "Dissertations, theses, and scholarly journal archive.",
        source: "ssw"
      },
      {
        name: "EBSCO Open Dissertations",
        url: "https://opendissertations.org/",
        desc: "Open-access database of graduate dissertations and theses.",
        source: "ssw"
      },
      {
        name: "OATD - Open Access Theses",
        url: "https://oatd.org/",
        desc: "Search open-access graduate theses and dissertations globally.",
        source: "ssw"
      },
      {
        name: "BRAC University IR",
        url: "https://dspace.bracu.ac.bd/",
        desc: "BRAC University Institutional Repository for theses and papers.",
        source: "ssw"
      },
      {
        name: "BUET Thesis Paper Portal",
        url: "http://lib.buet.ac.bd:8080/xmlui/handle/123456789/4/discover",
        desc: "BUET digital archive of engineering and research theses.",
        source: "ssw"
      },
      {
        name: "AUST Research & Publications",
        url: "https://aust.edu/research_and_publications",
        desc: "Ahsanullah University of Science and Technology research portal.",
        source: "ssw"
      },
      {
        name: "Sci-Hub",
        url: "https://sci-hub.se/",
        desc: "Listed paper lookup mirror from ssw.dreamtech4u.com.",
        source: "ssw"
      },
      {
        name: "Library Genesis (LibGen)",
        url: "https://libgen.is/",
        desc: "Listed academic book & article mirror from ssw.dreamtech4u.com.",
        source: "ssw"
      }
    ]
  },
  {
    id: "reading-notes",
    stepNumber: "04",
    title: "AI PDF Reading, Synthesis & Reference Management",
    description: "Interrogate PDFs, synthesize multiple papers into structured notes, and organize citations cleanly.",
    items: [
      {
        name: "Google NotebookLM",
        url: "https://notebooklm.google.com/",
        desc: "Upload multiple research PDFs to synthesize grounded answers, cross-comparisons, and audio briefs.",
        source: "ssw"
      },
      {
        name: "ChatPDF",
        url: "https://www.chatpdf.com/",
        desc: "Interactive Q&A over any research paper PDF.",
        source: "ssw"
      },
      {
        name: "Zotero",
        url: "https://www.zotero.org/",
        desc: "Free open-source reference manager for organizing PDFs, BibTeX, and citations.",
        source: "new"
      },
      {
        name: "Mendeley Reference Search",
        url: "https://www.mendeley.com/search/",
        desc: "Reference management and scholarly article search.",
        source: "ssw"
      }
    ]
  },
  {
    id: "coding-ml",
    stepNumber: "05",
    title: "AI Coding, ML Models, Datasets & Experiment Tracking",
    description: "Build prototypes, train models, run local LLMs, inspect open-source codebases, and track experiments.",
    items: [
      {
        name: "Google Colab",
        url: "https://colab.research.google.com/",
        desc: "Cloud Jupyter notebooks with free GPU/TPU access for ML experiments.",
        source: "ssw"
      },
      {
        name: "Kaggle",
        url: "https://www.kaggle.com/",
        desc: "Datasets, cloud notebooks, benchmarks, and ML competitions.",
        source: "ssw"
      },
      {
        name: "Hugging Face",
        url: "https://huggingface.co/",
        desc: "Open-source models, tokenizers, datasets, and demo Spaces.",
        source: "ssw"
      },
      {
        name: "Weights & Biases (WandB)",
        url: "https://wandb.ai/site",
        desc: "Experiment tracking, loss curves, hyperparameter sweeps, and model versioning.",
        source: "ssw"
      },
      {
        name: "DVC - Data Version Control",
        url: "https://dvc.org/",
        desc: "Git-like version control for datasets, pipelines, and ML models.",
        source: "ssw"
      },
      {
        name: "LM Studio - Local AI",
        url: "https://lmstudio.ai/",
        desc: "Run open-weights LLMs locally on your machine for private research testing.",
        source: "ssw"
      },
      {
        name: "ChatGPT",
        url: "https://chatgpt.com/",
        desc: "General reasoning, coding, data exploration, and adversarial critique.",
        source: "ssw"
      },
      {
        name: "Claude AI",
        url: "https://claude.ai/login",
        desc: "Long-context paper analysis, careful reasoning, and code synthesis.",
        source: "ssw"
      },
      {
        name: "Google Gemini",
        url: "https://gemini.google.com/app",
        desc: "Multimodal reasoning, coding, and large-document research support.",
        source: "ssw"
      },
      {
        name: "Mistral Le Chat",
        url: "https://chat.mistral.ai/chat",
        desc: "Fast European LLM assistant for coding and cross-model comparison.",
        source: "ssw"
      },
      {
        name: "Meta AI",
        url: "https://www.meta.ai/",
        desc: "Llama-powered conversational assistant for quick checks.",
        source: "ssw"
      },
      {
        name: "Cohere Dashboard",
        url: "https://dashboard.cohere.com/",
        desc: "Embeddings, reranking, and enterprise RAG experimentation.",
        source: "ssw"
      },
      {
        name: "GitHub Copilot",
        url: "https://github.com/copilot",
        desc: "AI pair programmer inside your IDE and GitHub workflows.",
        source: "ssw"
      },
      {
        name: "Qwen AI Coder",
        url: "https://coder.qwen.ai/",
        desc: "Specialized code generation and debugging model.",
        source: "ssw"
      },
      {
        name: "Blackbox AI Code Chat",
        url: "https://www.blackbox.ai/",
        desc: "AI coding assistant and snippet generator.",
        source: "ssw"
      },
      {
        name: "DeepWiki (Repo AI)",
        url: "https://deepwiki.com/",
        desc: "Ask AI questions about any GitHub repository's architecture and implementation.",
        source: "ssw"
      },
      {
        name: "Replit Workspace",
        url: "https://replit.com/",
        desc: "Browser-based collaborative coding and quick prototyping.",
        source: "ssw"
      },
      {
        name: "Fast.ai Neural Nets",
        url: "https://www.fast.ai/",
        desc: "Practical deep learning library and research courses.",
        source: "ssw"
      },
      {
        name: "Teachable Machine",
        url: "https://teachablemachine.withgoogle.com/",
        desc: "No-code quick ML model training for image, audio, and pose prototypes.",
        source: "ssw"
      },
      {
        name: "HackerGPT (AI OSINT & CTF)",
        url: "https://hackergpt.app/",
        desc: "AI assistant tailored for cybersecurity, OSINT, and security research.",
        source: "ssw"
      },
      {
        name: "UX Pilot - AI UI/UX Design",
        url: "https://uxpilot.ai/a/ui-list",
        desc: "AI-assisted UI/UX wireframing for research prototypes.",
        source: "ssw"
      },
      {
        name: "QuickRef.ME Cheat Sheets",
        url: "https://quickref.me/index.html",
        desc: "Quick syntax cheat sheets for Python, Git, LaTeX, and tools.",
        source: "ssw"
      },
      {
        name: "Futurepedia AI Directory",
        url: "https://www.futurepedia.io/ai-tools",
        desc: "Searchable directory of emerging AI research and productivity tools.",
        source: "ssw"
      }
    ]
  },
  {
    id: "writing-editing",
    stepNumber: "06",
    title: "Academic Writing, Editing, Grammar & Plagiarism Check",
    description: "Draft manuscripts, refine academic clarity, paraphrase carefully, and run plagiarism/AI checks.",
    items: [
      {
        name: "Jenni AI",
        url: "https://jenni.ai/",
        desc: "AI academic writing assistant with in-text citation support.",
        source: "ssw"
      },
      {
        name: "Paperpal Academic Writing",
        url: "https://paperpal.com/",
        desc: "Academic manuscript editing, language polishing, and pre-submission checks.",
        source: "ssw"
      },
      {
        name: "Writefull",
        url: "https://www.writefull.com/",
        desc: "Scientific writing feedback trained on published academic papers.",
        source: "ssw"
      },
      {
        name: "Trinka AI Grammar",
        url: "https://www.trinka.ai/",
        desc: "Grammar and style checker specialized for academic and technical papers.",
        source: "ssw"
      },
      {
        name: "Grammarly",
        url: "https://www.grammarly.com/",
        desc: "Grammar, tone, and clarity assistant.",
        source: "ssw"
      },
      {
        name: "LanguageTool Checker",
        url: "https://languagetool.org/",
        desc: "Multilingual grammar, style, and punctuation checker.",
        source: "ssw"
      },
      {
        name: "ProWritingAid",
        url: "https://prowritingaid.com/",
        desc: "Deep readability, pacing, and style reports.",
        source: "ssw"
      },
      {
        name: "Hemingway Editor",
        url: "https://hemingwayapp.com/",
        desc: "Highlights overly dense sentences and passive voice for clearer prose.",
        source: "ssw"
      },
      {
        name: "Smodin Research Paper Writer",
        url: "https://app.smodin.io/writer/research-paper",
        desc: "AI research outline and draft generator.",
        source: "ssw"
      },
      {
        name: "QuillBot Paraphraser",
        url: "https://quillbot.com/",
        desc: "Paraphrasing, summarizing, and grammar refinement.",
        source: "ssw"
      },
      {
        name: "Paraphraser.io",
        url: "https://www.paraphraser.io/",
        desc: "Text rephrasing utility.",
        source: "ssw"
      },
      {
        name: "Rephrase.info",
        url: "https://www.rephrase.info/",
        desc: "Sentence rewording helper.",
        source: "ssw"
      },
      {
        name: "Rytr AI Writer",
        url: "https://rytr.me/",
        desc: "Short-form AI writing and brainstorming assistant.",
        source: "ssw"
      },
      {
        name: "Sudowrite",
        url: "https://sudowrite.com/",
        desc: "AI writing and phrasing assistant.",
        source: "ssw"
      },
      {
        name: "Plag - Plagiarism & AI Checker",
        url: "https://my.plag.ai/",
        desc: "Check manuscript originality, similarity, and AI-generated patterns before submission.",
        source: "ssw",
        isDevil: true
      }
    ]
  },
  {
    id: "formatting-publish",
    stepNumber: "07",
    title: "LaTeX Formatting, Diagrams & Conference Publishing",
    description: "Typeset papers in LaTeX, draw architecture diagrams, prepare posters, and target conferences.",
    items: [
      {
        name: "Overleaf Online LaTeX Editor",
        url: "https://www.overleaf.com/project",
        desc: "Collaborative LaTeX editor for IEEE, Springer, ACM, and thesis templates.",
        source: "ssw"
      },
      {
        name: "Draw.io Diagrams",
        url: "https://www.draw.io/",
        desc: "Free diagramming tool for system architectures, flowcharts, and methodology figures.",
        source: "ssw"
      },
      {
        name: "AutoDraw AI",
        url: "https://www.autodraw.com/",
        desc: "AI-assisted fast vector sketching for clean conceptual icons.",
        source: "ssw"
      },
      {
        name: "Canva Graphics Editor",
        url: "https://www.canva.com/",
        desc: "Design research posters, graphical abstracts, and defense slides.",
        source: "ssw"
      },
      {
        name: "Google Drive",
        url: "https://drive.google.com/",
        desc: "Cloud storage and team collaboration for datasets and drafts.",
        source: "ssw"
      },
      {
        name: "Google Translate",
        url: "https://translate.google.com/",
        desc: "Translate non-English papers and terminology quickly.",
        source: "ssw"
      },
      {
        name: "IEEE Bangladesh Section",
        url: "https://www.ieeebd.com/",
        desc: "Local IEEE conferences, workshops, and community updates.",
        source: "ssw"
      },
      {
        name: "ICRPSET 2026 Conference",
        url: "https://csa.ru.ac.bd/icrpset/2026/#",
        desc: "Conference submission portal listed on ssw.dreamtech4u.com.",
        source: "ssw"
      }
    ]
  },
  {
    id: "learning",
    stepNumber: "08",
    title: "Research Methodology & AI Skill Building",
    description: "Strengthen research writing, peer-review skills, statistics, and AI/ML foundations.",
    items: [
      {
        name: "Wiley Researcher Academy",
        url: "https://www.wileyresearcheracademy.com/",
        desc: "Training on manuscript preparation, peer review, and ethical publishing.",
        source: "ssw"
      },
      {
        name: "eSupport for Research (YouTube)",
        url: "https://www.youtube.com/@eSupportforResearch",
        desc: "Video tutorials on academic research workflows and tools.",
        source: "ssw"
      },
      {
        name: "edX CS50 AI",
        url: "https://courses.edx.org/",
        desc: "Harvard CS50 AI & computer science foundations.",
        source: "ssw"
      },
      {
        name: "Claude Academy",
        url: "https://academy.claude.com/",
        desc: "Official learning hub for prompting and working effectively with Claude.",
        source: "ssw"
      },
      {
        name: "DataCamp Dashboard",
        url: "https://www.datacamp.com/home",
        desc: "Interactive Python, R, statistics, and machine learning tracks.",
        source: "ssw"
      },
      {
        name: "365 Data Science Courses",
        url: "https://learn.365datascience.com/courses/",
        desc: "Structured courses in data science, math, and AI.",
        source: "ssw"
      },
      {
        name: "Cognitive Class (IBM)",
        url: "https://courses.cognitiveclass.ai/dashboard",
        desc: "Free IBM courses on data science, AI, and cloud.",
        source: "ssw"
      },
      {
        name: "Coursera",
        url: "https://www.coursera.org/",
        desc: "University specializations in AI, deep learning, and research methods.",
        source: "ssw"
      },
      {
        name: "Udacity Nanodegrees",
        url: "https://classroom.udacity.com/me",
        desc: "Project-based AI and engineering nanodegree programs.",
        source: "ssw"
      }
    ]
  }
];
