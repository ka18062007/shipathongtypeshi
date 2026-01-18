# Movie Match Lab: Technical Story

## The Journey of Building a WhatsApp Chat Character Classifier

---

## 🎬 Introduction

**Movie Match Lab** is an AI-powered web application that analyzes WhatsApp group chat conversations and classifies each participant into a character from the Bollywood movie "3 Idiots" based on their communication style. This document tells the complete technical story of how we built this product from scratch.

---

## 📋 Problem Statement

> "People often text in ways that resemble the personalities of iconic movie characters—some are logical and calm, some sarcastic and humorous, while others are emotional or rebellious."

**Our Objective**: Build a system that:
1. Parses WhatsApp group chat exports
2. Analyzes each participant's communication patterns
3. Classifies them into movie characters using Machine Learning
4. Presents results through an engaging web interface

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           MOVIE MATCH LAB                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────────────────┐ │
│  │   Frontend   │────▶│   FastAPI    │────▶│   ML Classification      │ │
│  │   (React)    │◀────│   Backend    │◀────│   Pipeline               │ │
│  └──────────────┘     └──────────────┘     └──────────────────────────┘ │
│        │                    │                        │                   │
│        ▼                    ▼                        ▼                   │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────────────────┐ │
│  │ TypeScript   │     │ WhatsApp     │     │ TF-IDF + Logistic        │ │
│  │ Tailwind CSS │     │ Parser       │     │ Regression               │ │
│  │ Framer Motion│     │ Text         │     │ (scikit-learn)           │ │
│  └──────────────┘     │ Preprocessor │     └──────────────────────────┘ │
│                       └──────────────┘                                   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Technology Stack

### Backend (Python)
| Component | Technology | Purpose |
|-----------|------------|---------|
| Web Framework | **FastAPI** | Async REST API with automatic OpenAPI docs |
| ML Framework | **scikit-learn** | TF-IDF vectorization, Logistic Regression, SVM |
| NLP Preprocessing | **NLTK** | Tokenization, stopword removal, lemmatization |
| Data Handling | **pandas** | DataFrame operations for training data |
| Numerical Computing | **numpy** | Vector operations for similarity calculations |

### Frontend (TypeScript)
| Component | Technology | Purpose |
|-----------|------------|---------|
| Framework | **React 18** | Component-based UI |
| Language | **TypeScript** | Type-safe JavaScript |
| Styling | **Tailwind CSS** | Utility-first CSS framework |
| Animations | **Framer Motion** | Smooth animations and transitions |
| Build Tool | **Vite** | Fast development server and bundler |
| Routing | **React Router** | Client-side navigation |

---

## 📖 Development Process

### Phase 1: Data Preparation

#### Step 1.1: Movie Script Analysis

We started by analyzing the "3 Idiots" movie script (`Script.txt`) to extract character dialogue patterns.

```python
# Character dialogue extraction
def extract_dialogues_from_script(script_path: str) -> Dict[str, List[str]]:
    """
    Parse movie script and extract dialogues for each character.
    Handles multiple script formats:
    - "CHARACTER: dialogue"
    - "CHARACTER\ndialogue"
    """
```

**Training Data Statistics:**
| Character | Dialogues Extracted | Percentage |
|-----------|---------------------|------------|
| RANCHO | 451 | 30.5% |
| FARHAN | 304 | 20.6% |
| RAJU | 239 | 16.2% |
| PIA | 153 | 10.3% |
| VIRUS | 145 | 9.8% |
| CHATUR | 145 | 9.8% |
| MM | 32 | 2.2% |
| JOY | 10 | 0.7% |
| **TOTAL** | **1,479** | **100%** |

#### Step 1.2: WhatsApp Chat Parsing

We built a robust parser to handle WhatsApp export format:

```python
class WhatsAppParser:
    # Pattern: [DD/MM/YY, HH:MM:SS AM/PM] Username: Message
    MESSAGE_PATTERN = re.compile(
        r'^\[(\d{1,2}/\d{1,2}/\d{2,4}),\s*(\d{1,2}:\d{2}:\d{2})\s*(AM|PM)\]\s*([^:]+):\s*(.+)$'
    )
```

**Filtering Applied:**
- System messages (joined, left, added, removed)
- Media omitted placeholders
- Deleted messages
- URLs and emojis (optional)

---

### Phase 2: Text Preprocessing

Following NLP best practices, we implemented a comprehensive preprocessing pipeline using **NLTK**:

```python
class TextPreprocessor:
    def preprocess(self, text: str) -> str:
        # Step 1: Clean text (remove URLs, emojis, special chars)
        cleaned = self.clean_text(text)
        
        # Step 2: Tokenize using NLTK
        tokens = word_tokenize(cleaned.lower())
        
        # Step 3: Remove stopwords
        tokens = [t for t in tokens if t not in self.stop_words]
        
        # Step 4: Lemmatize
        tokens = [self.lemmatizer.lemmatize(t) for t in tokens]
        
        return ' '.join(tokens)
```

**Preprocessing Steps:**
1. **Cleaning**: Remove URLs, emojis, WhatsApp timestamps, special characters
2. **Tokenization**: Split text into words using NLTK's `word_tokenize`
3. **Lowercasing**: Convert all text to lowercase
4. **Stopword Removal**: Remove English stopwords + custom chat words (lol, haha, ok, etc.)
5. **Lemmatization**: Reduce words to base form (running → run)

---

### Phase 3: Feature Extraction (TF-IDF)

We used **TF-IDF (Term Frequency-Inverse Document Frequency)** vectorization to convert text into numerical features:

```python
self.vectorizer = TfidfVectorizer(
    max_features=5000,      # Top 5000 features
    ngram_range=(1, 2),     # Unigrams and bigrams
    min_df=2,               # Minimum document frequency
    max_df=0.95,            # Maximum document frequency
    sublinear_tf=True       # Apply sublinear TF scaling
)
```

**Why TF-IDF?**
- Captures word importance relative to the corpus
- Handles variable-length documents
- Works well with sparse text data
- Computationally efficient

**Feature Space:**
- Vocabulary size: **4,398 features**
- Training set: 1,183 samples × 4,398 features
- Test set: 296 samples × 4,398 features

---

### Phase 4: Model Training

We trained two supervised learning models as specified in the problem statement:

#### Model 1: Logistic Regression

```python
self.model = LogisticRegression(
    max_iter=1000,
    solver='lbfgs',
    class_weight='balanced'  # Handle class imbalance
)
```

**Results:**
- Test Accuracy: **39.53%**
- Cross-Validation: **37.11% ± 5.94%**

#### Model 2: Support Vector Machine (SVM)

```python
self.model = SVC(
    kernel='linear',
    probability=True,
    class_weight='balanced'
)
```

**Results:**
- Test Accuracy: **39.19%**
- Cross-Validation: **37.87% ± 6.20%**

**Why These Models?**
- Logistic Regression: Interpretable, fast, good baseline for text classification
- SVM: Effective in high-dimensional spaces (like TF-IDF vectors)
- Both support `class_weight='balanced'` for handling imbalanced data

---

### Phase 5: Model Evaluation

We evaluated models using standard metrics:

```python
# Accuracy
accuracy = accuracy_score(y_test, y_pred)

# Cross-validation (5-fold)
cv_scores = cross_val_score(model, X_train, y_train, cv=5)

# Confusion Matrix
conf_matrix = confusion_matrix(y_test, y_pred)

# Classification Report
report = classification_report(y_test, y_pred, target_names=classes)
```

**Evaluation Summary:**
| Metric | Logistic Regression | SVM |
|--------|---------------------|-----|
| Accuracy | 39.53% | 39.19% |
| CV Mean | 37.11% | 37.87% |
| CV Std | ±5.94% | ±6.20% |

**Note on Accuracy:** The ~40% accuracy is reasonable given:
1. 8-class classification (random baseline = 12.5%)
2. Highly imbalanced classes (RANCHO: 30% vs JOY: 0.7%)
3. Limited training data (1,479 samples)
4. Subtle personality differences in text

---

### Phase 6: Backend API Development

We built a **FastAPI** backend with the following endpoints:

```python
# Health check
GET /api/health

# Get all characters
GET /api/characters

# Upload chat and start analysis
POST /api/upload

# Get analysis results (with polling)
GET /api/results/{session_id}

# Train the ML model
POST /api/train

# Get model information
GET /api/model-info
```

**Key Features:**
- **Background Tasks**: Analysis runs asynchronously to prevent timeouts
- **Progress Tracking**: Real-time progress updates via polling
- **Session Management**: Each upload gets a unique session ID
- **CORS Support**: Allows frontend from any origin

**Analysis Pipeline:**
```
1. File Upload → Generate Session ID
2. Parse WhatsApp Chat (10%)
3. Aggregate User Messages (20%)
4. Load ML Model (30%)
5. Classify Each User (30-90%)
   - Preprocess text
   - TF-IDF vectorization
   - Logistic Regression prediction
6. Return Results (100%)
```

---

### Phase 7: Frontend Development

We built a modern, engaging React frontend:

#### Landing Page (`Index.tsx`)
- File upload zone with drag-and-drop
- Character cutouts decoration
- Animated elements with Framer Motion

#### Results Page (`Results.tsx`)
- Real-time progress bar during analysis
- Grid display of participant results
- Character cards with photos, traits, quotes

#### Character Card (`GroupMemberCard.tsx`)
```tsx
const GroupMemberCard = ({ participantName, character, index }) => {
  return (
    <motion.div>
      {/* Character Photo */}
      <img src={characterPhotoMap[character.id]} />
      
      {/* Character Name & Tagline */}
      <h3>{character.name}</h3>
      <p>{character.tagline}</p>
      
      {/* Sarcastic Description */}
      <p>{participantDescription}</p>
      
      {/* Personality Traits */}
      {character.traits.map(trait => (
        <ProgressBar value={trait.percentage} />
      ))}
      
      {/* Iconic Quote */}
      <p>"{character.iconicQuote}"</p>
    </motion.div>
  );
};
```

**UI Features:**
- Character photos from movie
- Sarcastic, funny trait names (e.g., "Chaos Engineering", "Existential Crisis")
- Iconic quotes from the movie
- Personalized descriptions for each participant
- Smooth animations and transitions

---

## 📁 Project Structure

```
hackathon/
├── shipathon/                    # Backend
│   ├── api.py                    # FastAPI application
│   ├── whatsapp_parser.py        # WhatsApp chat parsing
│   ├── text_preprocessor.py      # NLTK text preprocessing
│   ├── ml_classifier.py          # TF-IDF + ML classification
│   ├── user_analyzer.py          # GPT-based analysis (alternative)
│   ├── character_matcher.py      # Similarity matching (alternative)
│   ├── Script.txt                # Movie script for training
│   ├── character_classifier_*.pkl # Trained models
│   └── requirements.txt          # Python dependencies
│
├── frontend/movie-match-lab/     # Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Index.tsx         # Landing page
│   │   │   └── Results.tsx       # Results page
│   │   ├── components/
│   │   │   ├── GroupMemberCard.tsx
│   │   │   ├── GroupShareCard.tsx
│   │   │   └── ui/               # UI components
│   │   ├── data/
│   │   │   └── characters.ts     # Character definitions
│   │   └── config.ts             # API configuration
│   ├── public/
│   │   └── PHOTOS/               # Character images
│   └── package.json
│
├── IMPLEMENTATION_ANALYSIS.md    # Technical analysis
└── TECHNICAL_STORY.md            # This document
```

---

## 🔧 Key Technical Decisions

### 1. TF-IDF vs Word Embeddings
**Choice**: TF-IDF
**Reason**: 
- Interpretable features
- Works well with limited training data
- No pre-trained model required
- Faster training and inference

### 2. Logistic Regression vs Deep Learning
**Choice**: Logistic Regression
**Reason**:
- Sufficient for 1,479 training samples
- Interpretable predictions
- Fast inference for real-time API
- Class probability support

### 3. React vs Streamlit
**Choice**: React
**Reason**:
- Better user experience
- Real-time progress updates
- Custom animations and styling
- Production-ready architecture

### 4. Background Tasks vs Synchronous
**Choice**: Background Tasks (FastAPI BackgroundTasks)
**Reason**:
- Prevents API timeouts
- Allows progress tracking
- Better user experience

---

## 📊 Data Flow

```
┌─────────────┐
│ WhatsApp    │
│ .txt Export │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND PIPELINE                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐   │
│  │   PARSING    │───▶│ AGGREGATION  │───▶│PREPROCESSING │   │
│  │              │    │              │    │              │   │
│  │ • Regex      │    │ • Group by   │    │ • Tokenize   │   │
│  │   matching   │    │   user       │    │ • Stopwords  │   │
│  │ • Filter     │    │ • Combine    │    │ • Lemmatize  │   │
│  │   noise      │    │   messages   │    │              │   │
│  └──────────────┘    └──────────────┘    └──────────────┘   │
│                                                 │            │
│                                                 ▼            │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐   │
│  │   RESULTS    │◀───│CLASSIFICATION│◀───│   TF-IDF     │   │
│  │              │    │              │    │              │   │
│  │ • Character  │    │ • Logistic   │    │ • Vectorize  │   │
│  │ • Confidence │    │   Regression │    │ • 4398 feats │   │
│  │ • Probs      │    │ • Predict    │    │              │   │
│  └──────────────┘    └──────────────┘    └──────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
       │
       ▼
┌─────────────┐
│   FRONTEND  │
│   Display   │
└─────────────┘
```

---

## 🎯 Characters & Their Traits

| Character | Tagline | Sarcastic Traits |
|-----------|---------|------------------|
| **Rancho** | The Genius Rebel | Chaos Engineering, System Disruption, Philosophical Ranting |
| **Farhan** | The Passionate Artist | Existential Crisis, Friendzone Master, Emotional Rollercoaster |
| **Raju** | The Anxious Believer | Anxiety Overload, God-Fearing Mode, Unexpected Badassery |
| **Pia** | The Compassionate Rebel | Daddy Issues, Rebel Without Pause, Romantic Chaos |
| **Virus** | The Perfectionist | Toxic Motivation, Control Freak Mode, Stress Distribution |
| **Chatur** | The Ambitious Competitor | Rote Learning Pro, Competitive Obsession, Zero Chill Energy |
| **Joy Lobo** | The Tragic Dreamer | Underappreciated Genius, System Victim, Depression Mode |
| **MM** | The Loyal Sidekick | Background Character, Supporting Role Pro, Reliable Backup |

---

## 🚀 Running the Application

### Backend
```bash
cd shipathon
source venv/bin/activate
pip install -r requirements.txt

# Train the model (one-time)
python ml_classifier.py

# Start the API
uvicorn api:app --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend/movie-match-lab
npm install
npm run dev
```

### Access
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 📈 Future Improvements

1. **More Training Data**: Augment with fan-written dialogues
2. **Deep Learning**: Try BERT/transformers for better accuracy
3. **Multi-language**: Support Hindi messages
4. **More Movies**: Expand to other Bollywood/Hollywood films
5. **Real-time Analysis**: WebSocket for live chat analysis

---

## 🏆 Conclusion

Movie Match Lab successfully implements the problem statement requirements:

✅ **WhatsApp Chat Parsing** - Robust regex-based parser  
✅ **Text Preprocessing** - NLTK tokenization, stopword removal, lemmatization  
✅ **TF-IDF Vectorization** - scikit-learn with 4,398 features  
✅ **Supervised ML** - Logistic Regression & SVM classifiers  
✅ **Model Evaluation** - Accuracy, cross-validation, confusion matrix  
✅ **Web Interface** - Modern React frontend with FastAPI backend  

The application transforms WhatsApp group chats into fun, shareable character predictions while demonstrating practical NLP and machine learning techniques.

---

*Built with ❤️ for the Hackathon*
