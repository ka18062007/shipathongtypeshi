"""
FastAPI Backend for Movie Match Lab

This API serves the frontend with endpoints for:
- Uploading WhatsApp chat files
- Analyzing user personalities
- Matching users to movie characters
- Retrieving results and character data
"""

import os
import json
import uuid
import logging
import tempfile
from pathlib import Path
from typing import Dict, List, Optional, Any
from datetime import datetime

from fastapi import FastAPI, File, UploadFile, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel

# Import our existing modules
from whatsapp_parser import WhatsAppParser
from user_analyzer import UserAnalyzer
from character_matcher import CharacterMatcher

# Import new ML-based classifier (as per problem statement)
from ml_classifier import MovieCharacterClassifier
from text_preprocessor import TextPreprocessor

# Flag to use ML-based classification (TF-IDF + Logistic Regression)
USE_ML_CLASSIFIER = True
ML_MODEL_PATH = "character_classifier_logistic_regression.pkl"

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Movie Match Lab API",
    description="Backend API for matching WhatsApp chat users to 3 Idiots movie characters",
    version="1.0.0"
)

# CORS middleware - allow all origins for external access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for session results (in production, use Redis or database)
session_results: Dict[str, Dict] = {}

# Pydantic models
class CharacterResponse(BaseModel):
    id: str
    name: str
    fullName: str
    color: str
    colorSecondary: str
    tagline: str
    description: str
    traits: List[Dict[str, Any]]
    quotes: List[str]
    strengths: List[str]
    catchphrase: str
    emoji: str
    iconicQuote: str

class ParticipantResult(BaseModel):
    name: str
    character: CharacterResponse
    similarity_score: float
    participant_description: Optional[str] = None

class AnalysisResponse(BaseModel):
    session_id: str
    status: str
    participants: List[ParticipantResult]
    total_users: int


# Character mapping from backend character names to frontend character IDs
CHARACTER_MAP = {
    "RANCHO": "rancho",
    "FARHAN": "farhan",
    "RAJU": "raju",
    "PIA": "pia",
    "VIRUS": "virus",
    "DIRECTOR": "virus",
    "CHATUR": "chatur",
    "JOY": "joy",
    "JOY LOBO": "joy",
    "MILLIMETER": "mms",
    "MM": "mms",
}

# Load character data from frontend structure
def load_character_data() -> Dict[str, CharacterResponse]:
    """Load character data and return as dictionary indexed by ID."""
    # Default character data structure
    characters_data = {
        "rancho": CharacterResponse(
            id="rancho",
            name="Rancho",
            fullName="Rancchoddas Shamaldas Chanchad",
            color="hsl(340, 82%, 52%)",
            colorSecondary="hsl(340, 82%, 70%)",
            tagline="The Genius Rebel",
            description="You're a free-spirited innovator who believes learning should be about passion, not grades.",
            traits=[
                {"name": "Chaos Engineering", "percentage": 95, "color": "hsl(340, 82%, 52%)"},
                {"name": "System Disruption", "percentage": 88, "color": "hsl(207, 90%, 54%)"},
                {"name": "Philosophical Ranting", "percentage": 92, "color": "hsl(88, 100%, 51%)"},
            ],
            quotes=["Follow excellence, success will chase you!", "All is well!"],
            strengths=["Problem Solver", "Innovator", "Natural Leader"],
            catchphrase="Aal Izz Well!",
            emoji="🎓",
            iconicQuote="Follow excellence, success will chase you!"
        ),
        "farhan": CharacterResponse(
            id="farhan",
            name="Farhan",
            fullName="Farhan Qureshi",
            color="hsl(207, 90%, 54%)",
            colorSecondary="hsl(207, 90%, 70%)",
            tagline="The Passionate Artist",
            description="You're someone who dreams big but often feels pulled between expectations and passion.",
            traits=[
                {"name": "Existential Crisis", "percentage": 90, "color": "hsl(340, 82%, 52%)"},
                {"name": "Friendzone Master", "percentage": 95, "color": "hsl(207, 90%, 54%)"},
                {"name": "Emotional Rollercoaster", "percentage": 88, "color": "hsl(88, 100%, 51%)"},
            ],
            quotes=["I was born to be a wildlife photographer!", "Follow your heart!"],
            strengths=["Artistic Eye", "Loyal Friend", "Storyteller"],
            catchphrase="Follow your heart!",
            emoji="📷",
            iconicQuote="Dost fail ho jaye toh dukh hota hai... lekin dost first aaye toh zyada dukh hota hai!"
        ),
        "raju": CharacterResponse(
            id="raju",
            name="Raju",
            fullName="Raju Rastogi",
            color="hsl(54, 100%, 62%)",
            colorSecondary="hsl(54, 100%, 75%)",
            tagline="The Anxious Believer",
            description="You carry the weight of expectations on your shoulders but have a heart of gold.",
            traits=[
                {"name": "Anxiety Overload", "percentage": 98, "color": "hsl(340, 82%, 52%)"},
                {"name": "God-Fearing Mode", "percentage": 95, "color": "hsl(207, 90%, 54%)"},
                {"name": "Unexpected Badassery", "percentage": 88, "color": "hsl(54, 100%, 62%)"},
            ],
            quotes=["One day I will not be scared!", "Jai Bajrang Bali!"],
            strengths=["Unwavering Loyalty", "Honest to a Fault", "Family-Oriented"],
            catchphrase="Jai Bajrang Bali!",
            emoji="🙏",
            iconicQuote="One day I will not be scared!"
        ),
        "pia": CharacterResponse(
            id="pia",
            name="Pia",
            fullName="Pia Sahastrabuddhe",
            color="hsl(88, 100%, 51%)",
            colorSecondary="hsl(88, 100%, 70%)",
            tagline="The Compassionate Rebel",
            description="You're intelligent, independent, and unafraid to stand up against injustice.",
            traits=[
                {"name": "Daddy Issues", "percentage": 92, "color": "hsl(340, 82%, 52%)"},
                {"name": "Rebel Without Pause", "percentage": 95, "color": "hsl(207, 90%, 54%)"},
                {"name": "Romantic Chaos", "percentage": 88, "color": "hsl(54, 100%, 62%)"},
            ],
            quotes=["I won't marry someone I don't love!", "Love conquers all!"],
            strengths=["Strong-Willed", "Caring Heart", "Independent Thinker"],
            catchphrase="Love conquers all!",
            emoji="💚",
            iconicQuote="I won't marry someone I don't love!"
        ),
        "virus": CharacterResponse(
            id="virus",
            name="Virus",
            fullName="Viru Sahastrabuddhe",
            color="hsl(291, 64%, 42%)",
            colorSecondary="hsl(291, 64%, 60%)",
            tagline="The Perfectionist",
            description="You believe in excellence through discipline and hard work.",
            traits=[
                {"name": "Toxic Motivation", "percentage": 98, "color": "hsl(340, 82%, 52%)"},
                {"name": "Control Freak Mode", "percentage": 95, "color": "hsl(207, 90%, 54%)"},
                {"name": "Stress Distribution", "percentage": 92, "color": "hsl(88, 100%, 51%)"},
            ],
            quotes=["Life is a race. If you don't run fast, you'll be trampled!", "Excellence is not a skill, it's an attitude!"],
            strengths=["Disciplined", "Knowledgeable", "High Standards"],
            catchphrase="Life is a race!",
            emoji="🎖️",
            iconicQuote="Life is a race. If you don't run fast, you'll be trampled!"
        ),
        "chatur": CharacterResponse(
            id="chatur",
            name="Chatur",
            fullName="Chatur Ramalingam (Silencer)",
            color="hsl(36, 100%, 50%)",
            colorSecondary="hsl(36, 100%, 65%)",
            tagline="The Ambitious Competitor",
            description="You're driven by success and competition. You work incredibly hard.",
            traits=[
                {"name": "Rote Learning Pro", "percentage": 98, "color": "hsl(340, 82%, 52%)"},
                {"name": "Competitive Obsession", "percentage": 95, "color": "hsl(207, 90%, 54%)"},
                {"name": "Zero Chill Energy", "percentage": 92, "color": "hsl(88, 100%, 51%)"},
            ],
            quotes=["I will beat you one day!", "Chamatkaar!"],
            strengths=["Incredibly Hardworking", "Never Gives Up", "Goal-Oriented"],
            catchphrase="Chamatkaar!",
            emoji="📚",
            iconicQuote="Balatkar! Balatkar! Balatkar!"
        ),
        "joy": CharacterResponse(
            id="joy",
            name="Joy Lobo",
            fullName="Joy Lobo",
            color="hsl(4, 90%, 58%)",
            colorSecondary="hsl(4, 90%, 70%)",
            tagline="The Tragic Dreamer",
            description="You're a brilliant mind crushed by a system that doesn't understand you.",
            traits=[
                {"name": "Underappreciated Genius", "percentage": 95, "color": "hsl(340, 82%, 52%)"},
                {"name": "System Victim", "percentage": 92, "color": "hsl(207, 90%, 54%)"},
                {"name": "Depression Mode", "percentage": 88, "color": "hsl(54, 100%, 62%)"},
            ],
            quotes=["My invention could change the world!", "Dream big!"],
            strengths=["Brilliant Inventor", "Creative Thinker", "Passionate"],
            catchphrase="Dream big!",
            emoji="💡",
            iconicQuote="My invention could change the world!"
        ),
        "mms": CharacterResponse(
            id="mms",
            name="MM",
            fullName="Millimeter (MM)",
            color="hsl(187, 100%, 42%)",
            colorSecondary="hsl(187, 100%, 60%)",
            tagline="The Loyal Sidekick",
            description="You're always there for your friends, even when things get tough.",
            traits=[
                {"name": "Background Character", "percentage": 96, "color": "hsl(340, 82%, 52%)"},
                {"name": "Supporting Role Pro", "percentage": 94, "color": "hsl(207, 90%, 54%)"},
                {"name": "Reliable Backup", "percentage": 92, "color": "hsl(54, 100%, 62%)"},
            ],
            quotes=["Friends forever!", "Friendship first!"],
            strengths=["Always Reliable", "Great Friend", "Humble"],
            catchphrase="Friendship first!",
            emoji="🤝",
            iconicQuote="Friends forever!"
        ),
    }
    return characters_data


def map_character_name(backend_name: str) -> str:
    """Map backend character name to frontend character ID."""
    name_upper = backend_name.upper()
    return CHARACTER_MAP.get(name_upper, "rancho")  # Default to rancho if not found


def generate_participant_description(username: str, character_id: str, character_name: str) -> str:
    """Generate a sarcastic, funny description relating the participant to their character."""
    descriptions = {
        "rancho": [
            f"{username} thinks they're a genius but probably just Googles everything. Classic Rancho move!",
            f"{username} is that friend who says 'Aal Izz Well' when everything is clearly NOT well. Peak Rancho energy!",
            f"{username} believes in 'learning for passion' but we all know they just hate studying. Very Rancho of them!"
        ],
        "farhan": [
            f"{username} is stuck between their dreams and reality, just like Farhan between engineering and photography. The struggle is real!",
            f"{username} probably sends 'Follow your heart!' messages at 3 AM. Total Farhan vibes!",
            f"{username} is that friend who's always having an existential crisis about their career. Classic Farhan moment!"
        ],
        "raju": [
            f"{username} is constantly anxious but somehow always pulls through. Raju energy through and through!",
            f"{username} probably has 'Jai Bajrang Bali' as their status. Peak Raju behavior!",
            f"{username} is the friend who's scared of everything but brave when it matters. Very Raju of them!"
        ],
        "pia": [
            f"{username} is smart, independent, and definitely has daddy issues. Pia would be proud!",
            f"{username} stands up for what they believe in, even if it means fighting with their dad. Classic Pia move!",
            f"{username} is that friend who says 'I won't marry someone I don't love!' at every family gathering. Peak Pia energy!"
        ],
        "virus": [
            f"{username} is probably the group's resident perfectionist who stresses everyone out. Very Virus-like!",
            f"{username} thinks 'Life is a race' and makes everyone else run it too. Classic Virus behavior!",
            f"{username} is that friend who sends motivational quotes at 6 AM. Total Virus vibes!"
        ],
        "chatur": [
            f"{username} is the competitive friend who memorizes everything but understands nothing. Peak Chatur energy!",
            f"{username} probably says 'I will beat you one day!' after every exam. Very Chatur of them!",
            f"{username} is that friend who studies 24/7 but still gets confused by basic concepts. Classic Chatur move!"
        ],
        "joy": [
            f"{username} is brilliant but the system doesn't appreciate them. Joy would relate so hard!",
            f"{username} probably has amazing ideas that no one listens to. Peak Joy energy!",
            f"{username} is that friend who's ahead of their time but everyone thinks they're weird. Very Joy-like!"
        ],
        "mms": [
            f"{username} is the loyal friend who's always there but never gets the spotlight. Classic MM behavior!",
            f"{username} is that friend who supports everyone but no one notices. Peak MM energy!",
            f"{username} is the background character of the friend group, but the most reliable one. Very MM of them!"
        ],
    }
    
    import random
    char_descriptions = descriptions.get(character_id, descriptions["rancho"])
    return random.choice(char_descriptions)


async def analyze_chat_file_ml(session_id: str, file_path: str):
    """
    Background task to analyze uploaded chat file using ML-based classification.
    
    This follows the problem statement approach:
    1. Parse and clean WhatsApp chat
    2. Aggregate messages per user
    3. Text preprocessing (tokenization, stopword removal, lemmatization)
    4. TF-IDF vectorization
    5. Classification using trained Logistic Regression/SVM model
    """
    try:
        logger.info(f"Starting ML-based analysis for session {session_id}")
        logger.info(f"File path: {file_path}")
        
        # Verify file exists and is readable
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"Uploaded file not found: {file_path}")
        
        if not os.access(file_path, os.R_OK):
            raise PermissionError(f"Cannot read uploaded file: {file_path}")
        
        file_size = os.path.getsize(file_path)
        logger.info(f"File size: {file_size} bytes")
        
        # Stage 1: Parse WhatsApp chat (Chat Parsing & Cleaning)
        session_results[session_id].update({
            "progress": {
                "stage": "parsing",
                "message": "Parsing WhatsApp chat file...",
                "current": 0,
                "total": 0,
                "percentage": 10
            }
        })
        
        parser = WhatsAppParser(file_path)
        messages = parser.parse_file()
        
        if not messages or len(messages) == 0:
            raise ValueError("No messages found in the uploaded file. Please check the file format.")
        
        logger.info(f"Successfully parsed {len(messages)} messages")
        
        # Stage 2: User-wise Message Aggregation
        session_results[session_id].update({
            "progress": {
                "stage": "aggregating",
                "message": "Aggregating user messages...",
                "current": 0,
                "total": 0,
                "percentage": 20
            }
        })
        
        raw_user_data = parser.aggregate_user_messages()
        
        if not raw_user_data or len(raw_user_data) == 0:
            raise ValueError("No users found in the chat file.")
        
        cleaned_user_data = parser.clean_user_messages(raw_user_data)
        
        total_users = len(cleaned_user_data)
        logger.info(f"Aggregated messages for {total_users} users")
        
        # Stage 3: Load ML Classifier (TF-IDF + Logistic Regression)
        session_results[session_id].update({
            "progress": {
                "stage": "loading_model",
                "message": "Loading TF-IDF + ML classifier...",
                "current": 0,
                "total": total_users,
                "percentage": 30
            }
        })
        
        classifier = MovieCharacterClassifier(model_type='logistic_regression')
        
        # Check if trained model exists
        if os.path.exists(ML_MODEL_PATH):
            classifier.load_model(ML_MODEL_PATH)
            logger.info(f"Loaded trained model from {ML_MODEL_PATH}")
        else:
            # Train model on the fly if not exists
            logger.info("Training model on movie script...")
            script_path = "Script.txt"
            if os.path.exists(script_path):
                dialogues = classifier.extract_dialogues_from_script(script_path)
                df, texts, labels = classifier.prepare_training_data(dialogues)
                classifier.train(texts, labels)
                classifier.save_model(ML_MODEL_PATH)
            else:
                raise FileNotFoundError("Script.txt not found for model training")
        
        # Stage 4: Text Preprocessing + TF-IDF Vectorization + Classification
        participants = []
        characters_data = load_character_data()
        processed_count = 0
        
        for username, data in cleaned_user_data.items():
            try:
                messages_list = data.get('messages', [])
                if messages_list and len(messages_list) >= 3:  # Need enough messages
                    # Update progress
                    processed_count += 1
                    session_results[session_id].update({
                        "progress": {
                            "stage": "classifying",
                            "message": f"Classifying {username} ({processed_count}/{total_users})...",
                            "current": processed_count,
                            "total": total_users,
                            "percentage": 30 + int((processed_count / total_users) * 60)
                        }
                    })
                    
                    # Predict character using TF-IDF + ML
                    predicted_char, confidence, all_probs = classifier.predict_user_messages(messages_list)
                    
                    logger.info(f"User {username} -> {predicted_char} (confidence: {confidence:.2%})")
                    
                    # Map to frontend character ID
                    character_id = map_character_name(predicted_char)
                    character = characters_data.get(character_id, characters_data["rancho"])
                    
                    # Generate sarcastic description
                    participant_description = generate_participant_description(
                        username, character_id, character.name
                    )
                    
                    participants.append({
                        "name": username,
                        "character": character.dict(),
                        "similarity_score": round(confidence * 100, 1),  # Confidence as percentage
                        "participant_description": participant_description,
                        "all_probabilities": {k: round(v * 100, 1) for k, v in all_probs.items()}
                    })
                    
            except Exception as e:
                logger.error(f"Error classifying user {username}: {str(e)}")
        
        # Store results
        session_results[session_id] = {
            "status": "completed",
            "participants": participants,
            "total_users": len(participants),
            "method": "TF-IDF + Logistic Regression",
            "progress": {
                "stage": "completed",
                "message": "Analysis complete!",
                "current": len(participants),
                "total": len(participants),
                "percentage": 100
            },
            "created_at": datetime.now().isoformat()
        }
        
        logger.info(f"ML analysis completed for session {session_id}: {len(participants)} participants classified")
        
        # Clean up temporary file after successful analysis
        try:
            if os.path.exists(file_path):
                os.unlink(file_path)
                logger.info(f"Cleaned up temporary file: {file_path}")
        except Exception as cleanup_error:
            logger.warning(f"Failed to clean up temp file {file_path}: {cleanup_error}")
        
    except Exception as e:
        import traceback
        error_traceback = traceback.format_exc()
        logger.error(f"Error in ML analysis task for session {session_id}: {str(e)}")
        logger.error(f"Traceback: {error_traceback}")
        
        # Clean up temporary file on error
        try:
            if os.path.exists(file_path):
                os.unlink(file_path)
        except:
            pass
        
        session_results[session_id] = {
            "status": "error",
            "error": str(e),
            "traceback": error_traceback,
            "created_at": datetime.now().isoformat()
        }


async def analyze_chat_file_gpt(session_id: str, file_path: str):
    """
    Background task to analyze uploaded chat file using GPT-based analysis.
    (Original approach - kept for comparison)
    """
    try:
        logger.info(f"Starting GPT-based analysis for session {session_id}")
        logger.info(f"File path: {file_path}")
        
        # Verify file exists and is readable
        if not os.path.exists(file_path):
            raise FileNotFoundError(f"Uploaded file not found: {file_path}")
        
        if not os.access(file_path, os.R_OK):
            raise PermissionError(f"Cannot read uploaded file: {file_path}")
        
        file_size = os.path.getsize(file_path)
        logger.info(f"File size: {file_size} bytes")
        
        # Stage 1: Parse WhatsApp chat
        session_results[session_id].update({
            "progress": {
                "stage": "parsing",
                "message": "Parsing WhatsApp chat file...",
                "current": 0,
                "total": 0,
                "percentage": 10
            }
        })
        
        parser = WhatsAppParser(file_path)
        messages = parser.parse_file()
        
        if not messages or len(messages) == 0:
            raise ValueError("No messages found in the uploaded file. Please check the file format.")
        
        logger.info(f"Successfully parsed {len(messages)} messages")
        
        raw_user_data = parser.aggregate_user_messages()
        
        if not raw_user_data or len(raw_user_data) == 0:
            raise ValueError("No users found in the chat file.")
        
        cleaned_user_data = parser.clean_user_messages(raw_user_data)
        
        total_users = len(cleaned_user_data)
        logger.info(f"Parsed {total_users} users from chat")
        
        # Stage 2: Analyze users
        session_results[session_id].update({
            "progress": {
                "stage": "analyzing",
                "message": f"Analyzing personalities for {total_users} users...",
                "current": 0,
                "total": total_users,
                "percentage": 30
            }
        })
        
        analyzer = UserAnalyzer()
        user_profiles = {}
        analyzed_count = 0
        
        for username, data in cleaned_user_data.items():
            try:
                messages_list = data.get('messages', [])
                if messages_list:
                    # Update progress
                    analyzed_count += 1
                    session_results[session_id].update({
                        "progress": {
                            "stage": "analyzing",
                            "message": f"Analyzing {username} ({analyzed_count}/{total_users})...",
                            "current": analyzed_count,
                            "total": total_users,
                            "percentage": 30 + int((analyzed_count / total_users) * 40)
                        }
                    })
                    
                    analysis = analyzer.analyze_user(username, messages_list)
                    user_profiles[username] = {
                        "message_count": data.get('total_count', 0),
                        "personality_scores": analysis.get("personality_scores", {}),
                        "justifications": analysis.get("justifications", {}),
                    }
                    logger.info(f"Analyzed user: {username} ({analyzed_count}/{total_users})")
            except Exception as e:
                logger.error(f"Error analyzing user {username}: {str(e)}")
        
        # Stage 3: Load character profiles
        session_results[session_id].update({
            "progress": {
                "stage": "matching",
                "message": "Loading character profiles...",
                "current": 0,
                "total": len(user_profiles),
                "percentage": 75
            }
        })
        
        character_profiles_file = "character_profiles_top15.json"
        if not os.path.exists(character_profiles_file):
            character_profiles_file = "character_profiles_enhanced.json"
        
        if os.path.exists(character_profiles_file):
            with open(character_profiles_file, 'r', encoding='utf-8') as f:
                character_profiles = json.load(f)
        else:
            logger.warning("Character profiles file not found, using empty dict")
            character_profiles = {}
        
        # Stage 4: Match users to characters
        matcher = CharacterMatcher()
        participants = []
        characters_data = load_character_data()
        matched_count = 0
        
        for username, user_data in user_profiles.items():
            best_match = None
            best_score = 0
            
            if user_data.get("personality_scores"):
                # Find best matching character
                for char_name, char_data in character_profiles.items():
                    if char_data.get("personality_scores"):
                        user_vector = matcher.extract_personality_vector(user_data)
                        char_vector = matcher.extract_personality_vector(char_data)
                        
                        # Use cosine similarity
                        similarity = matcher.cosine_similarity_score(user_vector, char_vector)
                        
                        if similarity > best_score:
                            best_score = similarity
                            best_match = char_name
                
                # Map to frontend character ID
                character_id = map_character_name(best_match) if best_match else "rancho"
                character = characters_data.get(character_id, characters_data["rancho"])
                
                # Generate sarcastic description
                participant_description = generate_participant_description(
                    username, character_id, character.name
                )
                
                participants.append({
                    "name": username,
                    "character": character.dict(),
                    "similarity_score": round(best_score * 100, 1),  # Convert to percentage
                    "participant_description": participant_description
                })
                
                # Update progress
                matched_count += 1
                session_results[session_id].update({
                    "progress": {
                        "stage": "matching",
                        "message": f"Matching users to characters ({matched_count}/{len(user_profiles)})...",
                        "current": matched_count,
                        "total": len(user_profiles),
                        "percentage": 75 + int((matched_count / len(user_profiles)) * 20)
                    }
                })
        
        # Store results
        session_results[session_id] = {
            "status": "completed",
            "participants": participants,
            "total_users": len(participants),
            "progress": {
                "stage": "completed",
                "message": "Analysis complete!",
                "current": len(participants),
                "total": len(participants),
                "percentage": 100
            },
            "created_at": datetime.now().isoformat()
        }
        
        logger.info(f"Analysis completed for session {session_id}: {len(participants)} participants matched")
        
        # Clean up temporary file after successful analysis
        try:
            if os.path.exists(file_path):
                os.unlink(file_path)
                logger.info(f"Cleaned up temporary file: {file_path}")
        except Exception as cleanup_error:
            logger.warning(f"Failed to clean up temp file {file_path}: {cleanup_error}")
        
    except Exception as e:
        import traceback
        error_traceback = traceback.format_exc()
        logger.error(f"Error in analysis task for session {session_id}: {str(e)}")
        logger.error(f"Traceback: {error_traceback}")
        
        # Clean up temporary file on error
        try:
            if os.path.exists(file_path):
                os.unlink(file_path)
        except:
            pass
        
        session_results[session_id] = {
            "status": "error",
            "error": str(e),
            "traceback": error_traceback,
            "created_at": datetime.now().isoformat()
        }


async def analyze_chat_file(session_id: str, file_path: str):
    """
    Wrapper function that selects between ML-based and GPT-based analysis.
    
    Set USE_ML_CLASSIFIER = True for TF-IDF + Logistic Regression (problem statement approach)
    Set USE_ML_CLASSIFIER = False for GPT-based personality analysis (original approach)
    """
    if USE_ML_CLASSIFIER:
        logger.info("Using ML-based classification (TF-IDF + Logistic Regression)")
        await analyze_chat_file_ml(session_id, file_path)
    else:
        logger.info("Using GPT-based classification (personality vectors)")
        await analyze_chat_file_gpt(session_id, file_path)


@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "timestamp": datetime.now().isoformat(), "classifier": "ML (TF-IDF + Logistic Regression)" if USE_ML_CLASSIFIER else "GPT-based"}


@app.get("/api/characters")
async def get_characters():
    """Get all available characters."""
    characters_data = load_character_data()
    return {"characters": [char.dict() for char in characters_data.values()]}


@app.post("/api/train")
async def train_model():
    """
    Train the TF-IDF + Logistic Regression classifier on movie script.
    This endpoint should be called once to prepare the model.
    """
    try:
        script_path = "Script.txt"
        if not os.path.exists(script_path):
            raise HTTPException(status_code=404, detail="Script.txt not found")
        
        classifier = MovieCharacterClassifier(model_type='logistic_regression')
        
        # Extract dialogues from script
        dialogues = classifier.extract_dialogues_from_script(script_path)
        
        # Prepare training data
        df, texts, labels = classifier.prepare_training_data(dialogues)
        
        # Train the model
        metrics = classifier.train(texts, labels)
        
        # Save the model
        classifier.save_model(ML_MODEL_PATH)
        
        return {
            "status": "success",
            "message": "Model trained and saved successfully",
            "model_path": ML_MODEL_PATH,
            "metrics": {
                "accuracy": metrics["accuracy"],
                "cv_mean": metrics["cv_mean"],
                "cv_std": metrics["cv_std"],
                "classes": metrics["classes"],
                "training_samples": len(texts)
            }
        }
    except Exception as e:
        logger.error(f"Error training model: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/model-info")
async def get_model_info():
    """Get information about the current classifier."""
    model_exists = os.path.exists(ML_MODEL_PATH)
    
    return {
        "use_ml_classifier": USE_ML_CLASSIFIER,
        "model_type": "TF-IDF + Logistic Regression" if USE_ML_CLASSIFIER else "GPT-based Personality Analysis",
        "model_trained": model_exists,
        "model_path": ML_MODEL_PATH if model_exists else None,
        "approach": {
            "vectorization": "TF-IDF (Term Frequency-Inverse Document Frequency)",
            "preprocessing": "NLTK (tokenization, stopword removal, lemmatization)",
            "classifier": "Logistic Regression (scikit-learn)",
            "evaluation": "Accuracy, Cross-validation, Confusion Matrix"
        } if USE_ML_CLASSIFIER else {
            "analysis": "GPT-based personality trait extraction",
            "matching": "Cosine similarity between personality vectors"
        }
    }


@app.post("/api/upload")
async def upload_chat(file: UploadFile = File(...), background_tasks: BackgroundTasks = BackgroundTasks()):
    """Upload WhatsApp chat file and start analysis."""
    if not file.filename.endswith('.txt'):
        raise HTTPException(status_code=400, detail="File must be a .txt file")
    
    # Generate session ID
    session_id = str(uuid.uuid4())
    
    # Save uploaded file temporarily
    with tempfile.NamedTemporaryFile(mode='wb', delete=False, suffix='.txt') as tmp_file:
        content = await file.read()
        tmp_file.write(content)
        tmp_file_path = tmp_file.name
    
    # Initialize session status with progress
    session_results[session_id] = {
        "status": "processing",
        "participants": [],
        "total_users": 0,
        "progress": {
            "stage": "uploading",
            "message": "File uploaded, starting analysis...",
            "current": 0,
            "total": 0,
            "percentage": 0
        },
        "created_at": datetime.now().isoformat()
    }
    
    # Start background analysis
    background_tasks.add_task(analyze_chat_file, session_id, tmp_file_path)
    
    return {
        "session_id": session_id,
        "status": "processing",
        "message": "File uploaded successfully. Analysis in progress."
    }


@app.get("/api/results/{session_id}")
async def get_results(session_id: str):
    """Get analysis results for a session."""
    if session_id not in session_results:
        raise HTTPException(status_code=404, detail="Session not found")
    
    result = session_results[session_id]
    
    if result["status"] == "error":
        raise HTTPException(status_code=500, detail=result.get("error", "Analysis failed"))
    
    return result


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
