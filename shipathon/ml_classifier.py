"""
ML Classifier Module

This module implements the machine learning classification pipeline as specified
in the problem statement:

1. TF-IDF Vectorization - Convert text into numerical vectors
2. Model Training - Train Logistic Regression and SVM classifiers
3. Model Evaluation - Accuracy and confusion matrix metrics
4. Prediction - Classify new text into movie characters

Libraries used: scikit-learn, pandas, numpy (as per problem statement)
"""

import os
import re
import json
import logging
import pickle
from typing import Dict, List, Tuple, Optional, Any
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
from sklearn.preprocessing import LabelEncoder

from text_preprocessor import TextPreprocessor

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


class MovieCharacterClassifier:
    """
    Machine Learning classifier for matching users to movie characters.
    
    Implements the problem statement approach:
    - TF-IDF vectorization for feature extraction
    - Supervised learning with Logistic Regression/SVM
    - Evaluation using accuracy and confusion matrix
    """
    
    # Main characters from 3 Idiots
    TARGET_CHARACTERS = [
        'RANCHO', 'FARHAN', 'RAJU', 'PIA', 'VIRUS', 'CHATUR', 'JOY', 'MM'
    ]
    
    # Character name variations/aliases
    CHARACTER_ALIASES = {
        'RANCHODDAS': 'RANCHO',
        'PHUNSUKH': 'RANCHO',
        'WANGDU': 'RANCHO',
        'FARHAN QURESHI': 'FARHAN',
        'RAJU RASTOGI': 'RAJU',
        'PIA SAHASTRABUDDHE': 'PIA',
        'VIRU': 'VIRUS',
        'VIRU SAHASTRABUDDHE': 'VIRUS',
        'DIRECTOR': 'VIRUS',
        'CHATUR RAMALINGAM': 'CHATUR',
        'SILENCER': 'CHATUR',
        'JOY LOBO': 'JOY',
        'MILLIMETER': 'MM',
    }
    
    def __init__(self, model_type: str = 'logistic_regression'):
        """
        Initialize the classifier.
        
        Args:
            model_type: Type of classifier ('logistic_regression', 'svm', 'random_forest')
        """
        self.model_type = model_type
        self.preprocessor = TextPreprocessor()
        self.vectorizer = TfidfVectorizer(
            max_features=5000,
            ngram_range=(1, 2),  # Unigrams and bigrams
            min_df=2,
            max_df=0.95,
            sublinear_tf=True
        )
        self.label_encoder = LabelEncoder()
        self.model = None
        self.is_trained = False
        
        # Initialize the appropriate model
        if model_type == 'logistic_regression':
            self.model = LogisticRegression(
                max_iter=1000,
                solver='lbfgs',
                class_weight='balanced'
            )
        elif model_type == 'svm':
            self.model = SVC(
                kernel='linear',
                probability=True,
                class_weight='balanced'
            )
        elif model_type == 'random_forest':
            self.model = RandomForestClassifier(
                n_estimators=100,
                class_weight='balanced',
                random_state=42
            )
        else:
            raise ValueError(f"Unknown model type: {model_type}")
    
    def extract_dialogues_from_script(self, script_path: str) -> Dict[str, List[str]]:
        """
        Extract character dialogues from movie script.
        
        Args:
            script_path: Path to the script file
            
        Returns:
            Dictionary mapping character names to their dialogues
        """
        logger.info(f"Extracting dialogues from {script_path}")
        
        character_dialogues: Dict[str, List[str]] = {char: [] for char in self.TARGET_CHARACTERS}
        
        with open(script_path, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        # Pattern to match character name followed by dialogue
        # Handles formats like "FARHAN\nDialogue" or "FARHAN: Dialogue"
        lines = content.split('\n')
        current_character = None
        current_dialogue = []
        
        for line in lines:
            line = line.strip()
            
            if not line:
                # Empty line - save current dialogue if any
                if current_character and current_dialogue:
                    dialogue_text = ' '.join(current_dialogue)
                    if len(dialogue_text) > 10:  # Skip very short dialogues
                        character_dialogues[current_character].append(dialogue_text)
                    current_dialogue = []
                continue
            
            # Check if this line is a character name
            upper_line = line.upper().strip()
            
            # Remove parentheticals and stage directions
            if upper_line.startswith('(') or upper_line.startswith('['):
                continue
            
            # Check for character name
            matched_character = None
            for char in self.TARGET_CHARACTERS:
                if upper_line == char or upper_line.startswith(char + ' ') or upper_line.startswith(char + ':'):
                    matched_character = char
                    break
            
            # Check aliases
            if not matched_character:
                for alias, char in self.CHARACTER_ALIASES.items():
                    if upper_line == alias or upper_line.startswith(alias):
                        matched_character = char
                        break
            
            if matched_character:
                # Save previous dialogue
                if current_character and current_dialogue:
                    dialogue_text = ' '.join(current_dialogue)
                    if len(dialogue_text) > 10:
                        character_dialogues[current_character].append(dialogue_text)
                
                current_character = matched_character
                current_dialogue = []
                
                # Check if dialogue is on the same line
                if ':' in line:
                    dialogue_part = line.split(':', 1)[1].strip()
                    if dialogue_part:
                        current_dialogue.append(dialogue_part)
            elif current_character:
                # This is dialogue continuation
                # Skip stage directions and Hindi/non-English text
                if not line.startswith('(') and not line.startswith('['):
                    # Skip lines that are mostly non-ASCII (Hindi)
                    ascii_ratio = sum(1 for c in line if ord(c) < 128) / max(len(line), 1)
                    if ascii_ratio > 0.7:
                        current_dialogue.append(line)
        
        # Save last dialogue
        if current_character and current_dialogue:
            dialogue_text = ' '.join(current_dialogue)
            if len(dialogue_text) > 10:
                character_dialogues[current_character].append(dialogue_text)
        
        # Log statistics
        for char, dialogues in character_dialogues.items():
            logger.info(f"  {char}: {len(dialogues)} dialogues")
        
        return character_dialogues
    
    def prepare_training_data(self, character_dialogues: Dict[str, List[str]]) -> Tuple[pd.DataFrame, List[str], List[str]]:
        """
        Prepare training data from character dialogues.
        
        Args:
            character_dialogues: Dictionary mapping characters to dialogues
            
        Returns:
            Tuple of (DataFrame, texts, labels)
        """
        texts = []
        labels = []
        
        for character, dialogues in character_dialogues.items():
            for dialogue in dialogues:
                preprocessed = self.preprocessor.preprocess(dialogue)
                if preprocessed and len(preprocessed.split()) >= 3:
                    texts.append(preprocessed)
                    labels.append(character)
        
        df = pd.DataFrame({
            'text': texts,
            'character': labels
        })
        
        logger.info(f"Prepared {len(texts)} training samples")
        logger.info(f"Class distribution:\n{df['character'].value_counts()}")
        
        return df, texts, labels
    
    def train(self, texts: List[str], labels: List[str], test_size: float = 0.2) -> Dict[str, Any]:
        """
        Train the classifier on movie character dialogues.
        
        Args:
            texts: List of preprocessed text documents
            labels: List of character labels
            test_size: Fraction of data to use for testing
            
        Returns:
            Dictionary containing training metrics
        """
        logger.info(f"Training {self.model_type} classifier...")
        
        # Encode labels
        encoded_labels = self.label_encoder.fit_transform(labels)
        
        # Split data
        X_train, X_test, y_train, y_test = train_test_split(
            texts, encoded_labels, test_size=test_size, random_state=42, stratify=encoded_labels
        )
        
        # TF-IDF vectorization
        logger.info("Applying TF-IDF vectorization...")
        X_train_tfidf = self.vectorizer.fit_transform(X_train)
        X_test_tfidf = self.vectorizer.transform(X_test)
        
        logger.info(f"TF-IDF vocabulary size: {len(self.vectorizer.vocabulary_)}")
        logger.info(f"Training set size: {X_train_tfidf.shape}")
        logger.info(f"Test set size: {X_test_tfidf.shape}")
        
        # Train model
        logger.info(f"Training {self.model_type}...")
        self.model.fit(X_train_tfidf, y_train)
        
        # Evaluate
        y_pred = self.model.predict(X_test_tfidf)
        accuracy = accuracy_score(y_test, y_pred)
        
        # Cross-validation
        cv_scores = cross_val_score(self.model, X_train_tfidf, y_train, cv=5)
        
        # Confusion matrix
        conf_matrix = confusion_matrix(y_test, y_pred)
        
        # Classification report
        class_report = classification_report(
            y_test, y_pred,
            target_names=self.label_encoder.classes_,
            output_dict=True
        )
        
        self.is_trained = True
        
        metrics = {
            'accuracy': accuracy,
            'cv_scores': cv_scores.tolist(),
            'cv_mean': cv_scores.mean(),
            'cv_std': cv_scores.std(),
            'confusion_matrix': conf_matrix.tolist(),
            'classification_report': class_report,
            'classes': self.label_encoder.classes_.tolist()
        }
        
        logger.info(f"Training complete!")
        logger.info(f"Accuracy: {accuracy:.4f}")
        logger.info(f"Cross-validation: {cv_scores.mean():.4f} (+/- {cv_scores.std() * 2:.4f})")
        
        return metrics
    
    def predict(self, text: str) -> Tuple[str, float, Dict[str, float]]:
        """
        Predict character for a single text.
        
        Args:
            text: Raw text to classify
            
        Returns:
            Tuple of (predicted_character, confidence, all_probabilities)
        """
        if not self.is_trained:
            raise RuntimeError("Model must be trained before prediction")
        
        # Preprocess
        preprocessed = self.preprocessor.preprocess(text)
        
        if not preprocessed or len(preprocessed.split()) < 2:
            # Return random character with low confidence for very short text
            return self.label_encoder.classes_[0], 0.1, {}
        
        # Vectorize
        text_tfidf = self.vectorizer.transform([preprocessed])
        
        # Predict
        prediction = self.model.predict(text_tfidf)[0]
        predicted_character = self.label_encoder.inverse_transform([prediction])[0]
        
        # Get probabilities
        probabilities = self.model.predict_proba(text_tfidf)[0]
        prob_dict = {
            self.label_encoder.inverse_transform([i])[0]: float(prob)
            for i, prob in enumerate(probabilities)
        }
        
        confidence = float(max(probabilities))
        
        return predicted_character, confidence, prob_dict
    
    def predict_user_messages(self, messages: List[str]) -> Tuple[str, float, Dict[str, float]]:
        """
        Predict character for a user based on their combined messages.
        
        Args:
            messages: List of user's messages
            
        Returns:
            Tuple of (predicted_character, confidence, all_probabilities)
        """
        # Combine all messages into a single document
        combined_text = ' '.join(messages)
        return self.predict(combined_text)
    
    def save_model(self, path: str):
        """
        Save trained model to disk.
        
        Args:
            path: Path to save the model
        """
        model_data = {
            'model': self.model,
            'vectorizer': self.vectorizer,
            'label_encoder': self.label_encoder,
            'model_type': self.model_type,
            'is_trained': self.is_trained
        }
        
        with open(path, 'wb') as f:
            pickle.dump(model_data, f)
        
        logger.info(f"Model saved to {path}")
    
    def load_model(self, path: str):
        """
        Load trained model from disk.
        
        Args:
            path: Path to the saved model
        """
        with open(path, 'rb') as f:
            model_data = pickle.load(f)
        
        self.model = model_data['model']
        self.vectorizer = model_data['vectorizer']
        self.label_encoder = model_data['label_encoder']
        self.model_type = model_data['model_type']
        self.is_trained = model_data['is_trained']
        
        logger.info(f"Model loaded from {path}")


def train_and_save_model(script_path: str, model_path: str, model_type: str = 'logistic_regression'):
    """
    Train classifier on movie script and save to disk.
    
    Args:
        script_path: Path to movie script
        model_path: Path to save trained model
        model_type: Type of classifier to use
        
    Returns:
        Training metrics
    """
    classifier = MovieCharacterClassifier(model_type=model_type)
    
    # Extract dialogues
    dialogues = classifier.extract_dialogues_from_script(script_path)
    
    # Prepare training data
    df, texts, labels = classifier.prepare_training_data(dialogues)
    
    # Train
    metrics = classifier.train(texts, labels)
    
    # Save
    classifier.save_model(model_path)
    
    return metrics


def main():
    """Train and test the classifier."""
    script_path = "Script.txt"
    model_path = "character_classifier.pkl"
    
    if not os.path.exists(script_path):
        logger.error(f"Script file not found: {script_path}")
        return
    
    # Train models with different classifiers
    for model_type in ['logistic_regression', 'svm']:
        logger.info(f"\n{'='*50}")
        logger.info(f"Training {model_type.upper()} classifier")
        logger.info('='*50)
        
        metrics = train_and_save_model(
            script_path,
            f"character_classifier_{model_type}.pkl",
            model_type
        )
        
        print(f"\n{model_type.upper()} Results:")
        print(f"  Accuracy: {metrics['accuracy']:.4f}")
        print(f"  CV Score: {metrics['cv_mean']:.4f} (+/- {metrics['cv_std']*2:.4f})")
    
    # Test prediction
    logger.info("\nTesting prediction...")
    classifier = MovieCharacterClassifier()
    classifier.load_model("character_classifier_logistic_regression.pkl")
    
    test_messages = [
        "Follow excellence, success will chase you!",
        "I want to be a wildlife photographer, not an engineer!",
        "Jai Bajrang Bali! Please help me pass this exam.",
        "Life is a race. If you don't run fast, you'll be trampled!"
    ]
    
    for msg in test_messages:
        char, conf, probs = classifier.predict(msg)
        print(f"\nText: {msg[:50]}...")
        print(f"  Predicted: {char} (confidence: {conf:.2%})")


if __name__ == "__main__":
    main()
