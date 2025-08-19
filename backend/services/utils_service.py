import re
import json
import random
import string
from typing import Dict, List, Any, Optional, Union
from datetime import datetime, timedelta

class UtilsService:
    """Utility service with helper functions"""
    
    @staticmethod
    def generate_password(length: int = 12) -> str:
        """Generate a random secure password
        
        Args:
            length: Length of the password
            
        Returns:
            Random password string
        """
        # Define character sets
        lowercase = string.ascii_lowercase
        uppercase = string.ascii_uppercase
        digits = string.digits
        special = "!@#$%^&*()_-+=<>?/"
        
        # Ensure at least one character from each set
        password = [
            random.choice(lowercase),
            random.choice(uppercase),
            random.choice(digits),
            random.choice(special)
        ]
        
        # Fill the rest of the password
        all_chars = lowercase + uppercase + digits + special
        password.extend(random.choice(all_chars) for _ in range(length - 4))
        
        # Shuffle the password characters
        random.shuffle(password)
        
        return ''.join(password)
    
    @staticmethod
    def validate_email(email: str) -> bool:
        """Validate an email address
        
        Args:
            email: Email address to validate
            
        Returns:
            Boolean indicating if the email is valid
        """
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return bool(re.match(pattern, email))
    
    @staticmethod
    def validate_linkedin_url(url: str) -> bool:
        """Validate a LinkedIn profile URL
        
        Args:
            url: LinkedIn URL to validate
            
        Returns:
            Boolean indicating if the URL is valid
        """
        pattern = r'^https?://(?:www\.)?linkedin\.com/in/[\w\-]+/?$'
        return bool(re.match(pattern, url))
    
    @staticmethod
    def extract_variables_from_template(template: str) -> List[str]:
        """Extract variable placeholders from a message template
        
        Args:
            template: Message template string
            
        Returns:
            List of variable names
        """
        pattern = r'\{\{([^}]+)\}\}'
        matches = re.findall(pattern, template)
        return matches
    
    @staticmethod
    def fill_template(template: str, variables: Dict[str, str]) -> str:
        """Fill a message template with variables
        
        Args:
            template: Message template string
            variables: Dictionary of variable names and values
            
        Returns:
            Filled template string
        """
        result = template
        for var_name, var_value in variables.items():
            result = result.replace(f"{{{{{var_name}}}}}", var_value)
        return result
    
    @staticmethod
    def extract_keywords(text: str, max_keywords: int = 10) -> List[str]:
        """Extract keywords from text
        
        This is a simplified implementation. In a real system, this would use
        NLP techniques like TF-IDF or keyword extraction algorithms.
        
        Args:
            text: Text to extract keywords from
            max_keywords: Maximum number of keywords to extract
            
        Returns:
            List of keywords
        """
        # Convert to lowercase and remove punctuation
        text = re.sub(r'[^\w\s]', '', text.lower())
        
        # Split into words
        words = text.split()
        
        # Remove common stop words
        stop_words = {
            "a", "an", "the", "and", "or", "but", "if", "because", "as", "what",
            "when", "where", "how", "who", "which", "this", "that", "to", "in",
            "on", "at", "for", "with", "by", "about", "of", "from", "up", "down",
            "is", "am", "are", "was", "were", "be", "been", "being", "have", "has",
            "had", "do", "does", "did", "can", "could", "will", "would", "should",
            "i", "you", "he", "she", "it", "we", "they", "me", "him", "her", "us", "them"
        }
        
        filtered_words = [word for word in words if word not in stop_words and len(word) > 2]
        
        # Count word frequencies
        word_counts = {}
        for word in filtered_words:
            word_counts[word] = word_counts.get(word, 0) + 1
        
        # Sort by frequency
        sorted_words = sorted(word_counts.items(), key=lambda x: x[1], reverse=True)
        
        # Return top keywords
        return [word for word, count in sorted_words[:max_keywords]]
    
    @staticmethod
    def calculate_similarity(text1: str, text2: str) -> float:
        """Calculate similarity between two texts
        
        This is a simplified implementation using Jaccard similarity.
        In a real system, this would use more sophisticated NLP techniques.
        
        Args:
            text1: First text
            text2: Second text
            
        Returns:
            Similarity score between 0 and 1
        """
        # Convert to lowercase and remove punctuation
        text1 = re.sub(r'[^\w\s]', '', text1.lower())
        text2 = re.sub(r'[^\w\s]', '', text2.lower())
        
        # Split into words and remove stop words
        stop_words = {
            "a", "an", "the", "and", "or", "but", "if", "because", "as", "what",
            "when", "where", "how", "who", "which", "this", "that", "to", "in",
            "on", "at", "for", "with", "by", "about", "of", "from", "up", "down",
            "is", "am", "are", "was", "were", "be", "been", "being", "have", "has",
            "had", "do", "does", "did", "can", "could", "will", "would", "should",
            "i", "you", "he", "she", "it", "we", "they", "me", "him", "her", "us", "them"
        }
        
        words1 = set(word for word in text1.split() if word not in stop_words and len(word) > 2)
        words2 = set(word for word in text2.split() if word not in stop_words and len(word) > 2)
        
        # Calculate Jaccard similarity
        intersection = len(words1.intersection(words2))
        union = len(words1.union(words2))
        
        if union == 0:
            return 0.0
        
        return intersection / union
    
    @staticmethod
    def detect_language(text: str) -> str:
        """Detect the language of a text
        
        This is a simplified implementation. In a real system, this would use
        a language detection library like langdetect or fastText.
        
        Args:
            text: Text to detect language for
            
        Returns:
            Language code (e.g., 'en', 'es', 'fr')
        """
        # This is a very basic implementation that just checks for common words
        # in different languages
        
        # Convert to lowercase
        text = text.lower()
        
        # English
        english_words = {"the", "and", "is", "in", "to", "it", "that", "for", "you", "with"}
        english_count = sum(1 for word in text.split() if word in english_words)
        
        # Spanish
        spanish_words = {"el", "la", "los", "las", "y", "es", "en", "que", "por", "con"}
        spanish_count = sum(1 for word in text.split() if word in spanish_words)
        
        # French
        french_words = {"le", "la", "les", "et", "est", "en", "que", "pour", "dans", "un"}
        french_count = sum(1 for word in text.split() if word in french_words)
        
        # German
        german_words = {"der", "die", "das", "und", "ist", "in", "zu", "den", "für", "mit"}
        german_count = sum(1 for word in text.split() if word in german_words)
        
        # Find the language with the highest count
        counts = {
            "en": english_count,
            "es": spanish_count,
            "fr": french_count,
            "de": german_count
        }
        
        max_lang = max(counts.items(), key=lambda x: x[1])
        
        # If no language has a significant count, default to English
        if max_lang[1] == 0:
            return "en"
        
        return max_lang[0]
    
    @staticmethod
    def format_date(date_str: str, format_str: str = "%Y-%m-%d") -> str:
        """Format a date string
        
        Args:
            date_str: Date string in ISO format
            format_str: Output format string
            
        Returns:
            Formatted date string
        """
        try:
            date_obj = datetime.fromisoformat(date_str)
            return date_obj.strftime(format_str)
        except (ValueError, TypeError):
            return date_str
    
    @staticmethod
    def calculate_time_ago(date_str: str) -> str:
        """Calculate time ago from a date string
        
        Args:
            date_str: Date string in ISO format
            
        Returns:
            Human-readable time ago string
        """
        try:
            date_obj = datetime.fromisoformat(date_str)
            now = datetime.utcnow()
            delta = now - date_obj
            
            if delta.days > 365:
                years = delta.days // 365
                return f"{years} year{'s' if years != 1 else ''} ago"
            elif delta.days > 30:
                months = delta.days // 30
                return f"{months} month{'s' if months != 1 else ''} ago"
            elif delta.days > 0:
                return f"{delta.days} day{'s' if delta.days != 1 else ''} ago"
            elif delta.seconds > 3600:
                hours = delta.seconds // 3600
                return f"{hours} hour{'s' if hours != 1 else ''} ago"
            elif delta.seconds > 60:
                minutes = delta.seconds // 60
                return f"{minutes} minute{'s' if minutes != 1 else ''} ago"
            else:
                return "just now"
        except (ValueError, TypeError):
            return "unknown time ago"
    
    @staticmethod
    def truncate_text(text: str, max_length: int = 100, add_ellipsis: bool = True) -> str:
        """Truncate text to a maximum length
        
        Args:
            text: Text to truncate
            max_length: Maximum length
            add_ellipsis: Whether to add ellipsis at the end
            
        Returns:
            Truncated text
        """
        if len(text) <= max_length:
            return text
        
        truncated = text[:max_length].rstrip()
        if add_ellipsis:
            truncated += "..."
        
        return truncated
    
    @staticmethod
    def generate_unique_id(prefix: str = "") -> str:
        """Generate a unique ID
        
        Args:
            prefix: Optional prefix for the ID
            
        Returns:
            Unique ID string
        """
        unique_part = ''.join(random.choices(string.ascii_lowercase + string.digits, k=8))
        timestamp = int(datetime.utcnow().timestamp())
        return f"{prefix}{timestamp}{unique_part}"
    
    @staticmethod
    def parse_linkedin_profile_url(url: str) -> Optional[str]:
        """Parse a LinkedIn profile URL to extract the username
        
        Args:
            url: LinkedIn profile URL
            
        Returns:
            LinkedIn username or None if invalid
        """
        pattern = r'https?://(?:www\.)?linkedin\.com/in/([\w\-]+)/?'
        match = re.match(pattern, url)
        if match:
            return match.group(1)
        return None
    
    @staticmethod
    def is_valid_json(json_str: str) -> bool:
        """Check if a string is valid JSON
        
        Args:
            json_str: JSON string to validate
            
        Returns:
            Boolean indicating if the string is valid JSON
        """
        try:
            json.loads(json_str)
            return True
        except (json.JSONDecodeError, TypeError):
            return False
    
    @staticmethod
    def clean_html(html: str) -> str:
        """Remove HTML tags from a string
        
        Args:
            html: HTML string
            
        Returns:
            Clean text without HTML tags
        """
        pattern = r'<.*?>'
        return re.sub(pattern, '', html)
    
    @staticmethod
    def normalize_text(text: str) -> str:
        """Normalize text by removing extra whitespace
        
        Args:
            text: Text to normalize
            
        Returns:
            Normalized text
        """
        # Replace multiple whitespace characters with a single space
        text = re.sub(r'\s+', ' ', text)
        # Trim leading and trailing whitespace
        return text.strip()
    
    @staticmethod
    def extract_name_parts(full_name: str) -> Dict[str, str]:
        """Extract first and last name from a full name
        
        Args:
            full_name: Full name string
            
        Returns:
            Dictionary with first_name and last_name
        """
        parts = full_name.strip().split()
        if len(parts) == 1:
            return {"first_name": parts[0], "last_name": ""}
        elif len(parts) == 2:
            return {"first_name": parts[0], "last_name": parts[1]}
        else:
            return {"first_name": parts[0], "last_name": " ".join(parts[1:])}
    
    @staticmethod
    def get_industry_keywords() -> Dict[str, List[str]]:
        """Get a dictionary of industry keywords for classification
        
        Returns:
            Dictionary mapping industry names to keyword lists
        """
        return {
            "Technology": [
                "software", "hardware", "tech", "IT", "information technology",
                "SaaS", "cloud", "computing", "digital", "internet", "web", "app",
                "application", "developer", "programming", "code", "algorithm",
                "AI", "artificial intelligence", "machine learning", "data science",
                "big data", "analytics", "cybersecurity", "security", "network",
                "database", "DevOps", "agile", "scrum", "product manager"
            ],
            "Finance": [
                "finance", "financial", "banking", "bank", "investment", "investor",
                "wealth", "asset", "management", "fund", "hedge", "private equity",
                "venture capital", "VC", "stock", "bond", "security", "securities",
                "trading", "trader", "CFO", "controller", "accounting", "accountant",
                "audit", "auditor", "tax", "compliance", "risk", "insurance"
            ],
            "Healthcare": [
                "health", "healthcare", "medical", "medicine", "doctor", "physician",
                "nurse", "hospital", "clinic", "patient", "care", "treatment",
                "therapy", "therapeutic", "pharma", "pharmaceutical", "drug",
                "biotech", "biotechnology", "life science", "clinical", "research",
                "development", "R&D", "regulatory", "FDA", "device", "diagnostic"
            ],
            "Marketing": [
                "marketing", "market", "brand", "branding", "advertise", "advertising",
                "ad", "campaign", "content", "social media", "digital marketing",
                "SEO", "SEM", "PPC", "growth", "acquisition", "retention", "funnel",
                "conversion", "lead", "customer", "consumer", "audience", "target",
                "segment", "positioning", "messaging", "communication", "PR"
            ],
            "Sales": [
                "sales", "sell", "selling", "revenue", "business development",
                "BD", "account", "executive", "manager", "representative", "SDR",
                "BDR", "AE", "client", "customer", "prospect", "lead", "opportunity",
                "pipeline", "forecast", "quota", "target", "close", "deal", "contract",
                "negotiate", "proposal", "pitch", "presentation", "CRM", "Salesforce"
            ],
            "Human Resources": [
                "HR", "human resources", "people", "talent", "acquisition", "recruiting",
                "recruiter", "hire", "hiring", "onboarding", "training", "development",
                "learning", "performance", "review", "compensation", "benefits",
                "culture", "engagement", "employee", "workforce", "staff", "team",
                "diversity", "inclusion", "DEI", "HRIS", "payroll", "compliance"
            ],
            "Education": [
                "education", "educational", "school", "university", "college", "academy",
                "academic", "student", "teacher", "professor", "faculty", "instructor",
                "curriculum", "course", "class", "learning", "teaching", "training",
                "e-learning", "online learning", "edtech", "educational technology",
                "K-12", "higher education", "degree", "certificate", "program"
            ],
            "Manufacturing": [
                "manufacturing", "manufacture", "production", "factory", "plant",
                "assembly", "fabrication", "industrial", "industry", "machinery",
                "equipment", "automation", "robotics", "supply chain", "logistics",
                "inventory", "quality", "control", "assurance", "lean", "six sigma",
                "process", "improvement", "engineering", "design", "product development"
            ],
            "Retail": [
                "retail", "retailer", "store", "shop", "shopping", "e-commerce",
                "commerce", "merchant", "merchandise", "product", "consumer",
                "customer", "buyer", "purchase", "sale", "discount", "promotion",
                "price", "pricing", "inventory", "stock", "supply chain", "fulfillment",
                "logistics", "distribution", "channel", "omnichannel", "POS"
            ],
            "Consulting": [
                "consulting", "consultant", "consultancy", "advisor", "advisory",
                "strategy", "strategic", "management", "business", "professional",
                "service", "solution", "problem", "solving", "analysis", "recommendation",
                "implementation", "project", "engagement", "client", "firm", "practice",
                "expertise", "specialist", "generalist", "industry", "functional"
            ]
        }
    
    @staticmethod
    def classify_industry(text: str) -> List[Dict[str, Union[str, float]]]:
        """Classify text into industries based on keyword matching
        
        Args:
            text: Text to classify
            
        Returns:
            List of dictionaries with industry name and confidence score
        """
        # Normalize text
        text = text.lower()
        
        # Get industry keywords
        industry_keywords = UtilsService.get_industry_keywords()
        
        # Calculate scores for each industry
        scores = {}
        for industry, keywords in industry_keywords.items():
            score = 0
            for keyword in keywords:
                if keyword.lower() in text:
                    score += 1
            
            if score > 0:
                # Normalize score based on number of keywords
                normalized_score = score / len(keywords)
                scores[industry] = normalized_score
        
        # Sort industries by score
        sorted_industries = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        
        # Return top industries with scores
        return [
            {"industry": industry, "confidence": score}
            for industry, score in sorted_industries
            if score > 0
        ]

# Singleton instance for use throughout the application
utils_service = UtilsService()