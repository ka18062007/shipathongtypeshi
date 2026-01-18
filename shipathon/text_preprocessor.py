"""
Text Preprocessor Module

This module provides text preprocessing functionality using NLTK for:
- Tokenization
- Lowercasing
- Stopword removal
- Lemmatization
- Text cleaning

Following the problem statement requirements for NLP preprocessing.
"""

import re
import string
import logging
from typing import List, Optional

import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt', quiet=True)

try:
    nltk.data.find('tokenizers/punkt_tab')
except LookupError:
    nltk.download('punkt_tab', quiet=True)

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords', quiet=True)

try:
    nltk.data.find('corpora/wordnet')
except LookupError:
    nltk.download('wordnet', quiet=True)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


class TextPreprocessor:
    """
    Text preprocessing class using NLTK.
    
    Implements the preprocessing pipeline as specified in the problem statement:
    - Tokenization
    - Lowercasing
    - Stopword removal
    - Lemmatization
    """
    
    def __init__(self, remove_stopwords: bool = True, lemmatize: bool = True):
        """
        Initialize the preprocessor.
        
        Args:
            remove_stopwords: Whether to remove stopwords
            lemmatize: Whether to apply lemmatization
        """
        self.remove_stopwords = remove_stopwords
        self.lemmatize = lemmatize
        
        # Initialize NLTK components
        self.stop_words = set(stopwords.words('english'))
        self.lemmatizer = WordNetLemmatizer()
        
        # Add custom stopwords for chat data
        self.custom_stopwords = {
            'ok', 'okay', 'yeah', 'yes', 'no', 'hey', 'hi', 'hello',
            'bye', 'thanks', 'thank', 'please', 'lol', 'haha', 'hehe',
            'hmm', 'um', 'uh', 'oh', 'ah', 'ya', 'yep', 'nope',
            'gonna', 'wanna', 'gotta', 'kinda', 'sorta', 'dunno',
            'im', 'youre', 'hes', 'shes', 'theyre', 'weve', 'ive',
            'dont', 'doesnt', 'didnt', 'wont', 'cant', 'couldnt',
            'shouldnt', 'wouldnt', 'isnt', 'arent', 'wasnt', 'werent',
            'hasnt', 'havent', 'hadnt', 'thats', 'whats', 'hows',
            'bro', 'dude', 'man', 'guy', 'guys', 'like', 'just',
            'really', 'actually', 'basically', 'literally', 'totally',
        }
        self.stop_words.update(self.custom_stopwords)
        
        # URL pattern
        self.url_pattern = re.compile(
            r'http[s]?://(?:[a-zA-Z]|[0-9]|[$-_@.&+]|[!*\\(\\),]|(?:%[0-9a-fA-F][0-9a-fA-F]))+'
        )
        
        # Emoji pattern
        self.emoji_pattern = re.compile(
            "["
            "\U0001F600-\U0001F64F"  # emoticons
            "\U0001F300-\U0001F5FF"  # symbols & pictographs
            "\U0001F680-\U0001F6FF"  # transport & map symbols
            "\U0001F1E0-\U0001F1FF"  # flags
            "\U00002702-\U000027B0"
            "\U000024C2-\U0001F251"
            "]+",
            flags=re.UNICODE
        )
        
        # WhatsApp timestamp pattern
        self.whatsapp_pattern = re.compile(
            r'\[?\d{1,2}/\d{1,2}/\d{2,4},?\s*\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM)?\]?\s*[^:]*:\s*',
            re.IGNORECASE
        )
    
    def clean_text(self, text: str) -> str:
        """
        Clean raw text by removing noise.
        
        Args:
            text: Raw text string
            
        Returns:
            Cleaned text string
        """
        if not text:
            return ""
        
        # Remove WhatsApp timestamps and usernames
        text = self.whatsapp_pattern.sub('', text)
        
        # Remove URLs
        text = self.url_pattern.sub('', text)
        
        # Remove emojis
        text = self.emoji_pattern.sub('', text)
        
        # Remove special characters but keep apostrophes for contractions
        text = re.sub(r"[^\w\s']", ' ', text)
        
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text).strip()
        
        return text
    
    def tokenize(self, text: str) -> List[str]:
        """
        Tokenize text into words.
        
        Args:
            text: Text string to tokenize
            
        Returns:
            List of tokens
        """
        try:
            return word_tokenize(text.lower())
        except Exception as e:
            logger.warning(f"Tokenization failed: {e}, falling back to simple split")
            return text.lower().split()
    
    def remove_stopwords_from_tokens(self, tokens: List[str]) -> List[str]:
        """
        Remove stopwords from token list.
        
        Args:
            tokens: List of tokens
            
        Returns:
            Filtered list of tokens
        """
        return [token for token in tokens if token not in self.stop_words and len(token) > 2]
    
    def lemmatize_tokens(self, tokens: List[str]) -> List[str]:
        """
        Lemmatize tokens.
        
        Args:
            tokens: List of tokens
            
        Returns:
            List of lemmatized tokens
        """
        return [self.lemmatizer.lemmatize(token) for token in tokens]
    
    def preprocess(self, text: str) -> str:
        """
        Full preprocessing pipeline.
        
        Args:
            text: Raw text string
            
        Returns:
            Preprocessed text string
        """
        # Step 1: Clean text
        cleaned = self.clean_text(text)
        
        if not cleaned:
            return ""
        
        # Step 2: Tokenize
        tokens = self.tokenize(cleaned)
        
        # Step 3: Remove stopwords (if enabled)
        if self.remove_stopwords:
            tokens = self.remove_stopwords_from_tokens(tokens)
        
        # Step 4: Lemmatize (if enabled)
        if self.lemmatize:
            tokens = self.lemmatize_tokens(tokens)
        
        # Step 5: Remove very short tokens and non-alphabetic tokens
        tokens = [t for t in tokens if len(t) > 2 and t.isalpha()]
        
        # Join back to string for TF-IDF
        return ' '.join(tokens)
    
    def preprocess_documents(self, documents: List[str]) -> List[str]:
        """
        Preprocess a list of documents.
        
        Args:
            documents: List of raw text strings
            
        Returns:
            List of preprocessed text strings
        """
        return [self.preprocess(doc) for doc in documents]


def main():
    """Test the preprocessor."""
    preprocessor = TextPreprocessor()
    
    # Test with sample WhatsApp message
    sample = "[12/01/24, 10:30:45 AM] John: Hey guys! What's up? Check this out https://example.com 😊"
    
    print("Original:", sample)
    print("Preprocessed:", preprocessor.preprocess(sample))


if __name__ == "__main__":
    main()
