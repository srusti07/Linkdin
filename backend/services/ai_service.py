import os
import random
from typing import List, Dict, Any, Optional
from datetime import datetime

# In a production environment, you would use actual OpenAI API
# import openai

# Mock data for demonstration purposes
MOCK_PROFILE_INSIGHTS = {
    "industries": [
        "Technology", "SaaS", "Finance", "Healthcare", "Education", 
        "Manufacturing", "Retail", "Marketing", "Consulting", "Real Estate"
    ],
    "job_roles": [
        "CEO", "CTO", "CFO", "COO", "VP of Sales", "VP of Marketing", 
        "Director of HR", "Product Manager", "Sales Manager", "Marketing Manager"
    ],
    "company_sizes": [
        "Startup (1-10)", "Small (11-50)", "Medium (51-200)", 
        "Large (201-1000)", "Enterprise (1000+)"
    ],
    "interests": [
        "AI", "Machine Learning", "Digital Transformation", "Remote Work", 
        "Leadership", "Team Building", "Sales Strategy", "Marketing Automation", 
        "Customer Experience", "Business Growth"
    ],
    "pain_points": [
        "Low response rates", "Inefficient prospecting", "Manual outreach", 
        "Poor lead quality", "Long sales cycles", "High customer acquisition cost", 
        "Difficulty scaling sales operations", "Inconsistent messaging", 
        "Limited personalization", "Lack of insights from data"
    ],
    "triggers": [
        "New job", "Company funding", "Product launch", "Industry award", 
        "Published article", "Conference speaker", "Company expansion", 
        "New office location", "Hiring spree", "Quarterly earnings"
    ]
}

class AIService:
    """Service for AI-powered features like profile analysis and message generation"""
    
    def __init__(self, api_key: Optional[str] = None):
        """Initialize the AI service with optional API key"""
        self.api_key = api_key or os.getenv("OPENAI_API_KEY")
        # In a real implementation, you would set up the OpenAI client here
        # openai.api_key = self.api_key
    
    def analyze_profile(self, profile_data: Dict[str, Any]) -> Dict[str, Any]:
        """Analyze a LinkedIn profile to extract insights
        
        In a real implementation, this would use NLP to analyze the profile text,
        extract entities, and identify key information about the prospect.
        
        Args:
            profile_data: Dictionary containing profile information
            
        Returns:
            Dictionary with extracted insights
        """
        # Mock implementation for demonstration
        name = profile_data.get("name", "")
        company = profile_data.get("company", "")
        job_title = profile_data.get("job_title", "")
        industry = profile_data.get("industry", random.choice(MOCK_PROFILE_INSIGHTS["industries"]))
        
        # Generate random insights for demo purposes
        recent_posts = [
            f"Posted about {random.choice(MOCK_PROFILE_INSIGHTS['interests'])} last week",
            f"Commented on an article about {random.choice(MOCK_PROFILE_INSIGHTS['interests'])}",
            f"Shared a post about {random.choice(MOCK_PROFILE_INSIGHTS['interests'])}"
        ]
        
        pain_points = random.sample(MOCK_PROFILE_INSIGHTS["pain_points"], 2)
        interests = random.sample(MOCK_PROFILE_INSIGHTS["interests"], 3)
        recent_triggers = []
        
        # Randomly decide if there's a recent trigger
        if random.random() > 0.5:
            trigger = random.choice(MOCK_PROFILE_INSIGHTS["triggers"])
            if trigger == "New job":
                recent_triggers.append(f"Started new position as {job_title} at {company} recently")
            elif trigger == "Company funding":
                recent_triggers.append(f"{company} announced a new funding round recently")
            else:
                recent_triggers.append(f"Recent {trigger.lower()} detected")
        
        # Calculate engagement score (0.0 to 1.0)
        engagement_score = round(random.uniform(0.3, 0.9), 2)
        
        return {
            "name": name,
            "company": company,
            "job_title": job_title,
            "industry": industry,
            "recent_posts": recent_posts,
            "inferred_pain_points": pain_points,
            "interests": interests,
            "recent_triggers": recent_triggers,
            "engagement_score": engagement_score,
            "best_time_to_contact": self._get_best_contact_time(),
            "recommended_approach": self._generate_approach_recommendation(job_title, industry, pain_points),
            "analysis_timestamp": datetime.utcnow().isoformat()
        }
    
    def generate_message(self, 
                        prospect_data: Dict[str, Any], 
                        campaign_data: Optional[Dict[str, Any]] = None,
                        message_type: str = "connection",
                        custom_instructions: Optional[str] = None) -> Dict[str, Any]:
        """Generate a personalized message for a prospect
        
        In a real implementation, this would use GPT to generate a personalized
        message based on the prospect's profile, campaign goals, and message type.
        
        Args:
            prospect_data: Dictionary containing prospect information
            campaign_data: Optional dictionary with campaign settings
            message_type: Type of message to generate (connection, follow-up, etc.)
            custom_instructions: Optional specific instructions for message generation
            
        Returns:
            Dictionary with generated message and metadata
        """
        # Extract key information
        name = prospect_data.get("name", "")
        first_name = name.split()[0] if name else "there"
        company = prospect_data.get("company", "your company")
        job_title = prospect_data.get("job_title", "professional")
        industry = prospect_data.get("industry", "your industry")
        
        # Get personalization factors
        personalization_factors = []
        variables_used = ["first_name"]
        
        if company:
            personalization_factors.append("company")
            variables_used.append("company")
            
        if job_title:
            personalization_factors.append("job_title")
            variables_used.append("job_title")
            
        if industry:
            personalization_factors.append("industry")
            variables_used.append("industry")
        
        # Check for recent triggers
        recent_triggers = prospect_data.get("recent_triggers", [])
        if recent_triggers:
            personalization_factors.append("recent_trigger")
        
        # Get interests for personalization
        interests = prospect_data.get("interests", [])
        if interests:
            personalization_factors.append("interests")
            
        # Determine tone based on campaign settings
        tone = "conversational"
        if campaign_data and "brand_voice" in campaign_data:
            tone = campaign_data["brand_voice"]
        
        # Generate message based on type
        content = ""
        
        if message_type == "connection":
            # Connection request message
            if recent_triggers:
                # Personalize based on trigger
                trigger = recent_triggers[0]
                if "new position" in trigger.lower() or "new job" in trigger.lower():
                    content = f"Hi {first_name}, congrats on your new role as {job_title} at {company}! I help {job_title}s in {industry} improve their sales outreach with AI. Would love to connect!"
                elif "funding" in trigger.lower():
                    content = f"Hi {first_name}, congratulations on {company}'s recent funding round! I help growing companies in {industry} scale their sales operations with AI. Would you be open to connecting?"
                else:
                    content = f"Hi {first_name}, I noticed your recent activity about {interests[0] if interests else 'sales automation'}. I help {job_title}s at {industry} companies improve their outreach. Would love to connect!"
            else:
                # Standard connection request
                content = f"Hi {first_name}, I noticed you're a {job_title} at {company}. I help professionals in {industry} improve their sales results with AI-powered outreach. Would you be open to connecting?"
        
        elif message_type == "follow_up":
            # Follow-up message after connection
            content = f"Hi {first_name}, thanks for connecting! As I mentioned, I help {job_title}s at {industry} companies like {company} improve their sales results with personalized AI outreach. Would you be interested in learning how we've helped similar companies increase response rates by 40%?"
        
        elif message_type == "meeting_request":
            # Meeting request message
            content = f"Hi {first_name}, I've been thinking about how our solution could specifically help you at {company}. I'd love to schedule a quick 15-minute call to show you how other {job_title}s in {industry} are using our platform. Would you have time this week?"
        
        else:
            # Generic message
            content = f"Hi {first_name}, I hope this message finds you well. I wanted to reach out regarding our AI-powered sales automation platform that might be relevant for your work as a {job_title} at {company}."
        
        # Adjust tone based on campaign settings
        if tone == "formal":
            content = content.replace("Hi", "Dear").replace("I'd love", "I would like").replace("quick", "brief")
        elif tone == "enthusiastic":
            content = content.replace("Hi", "Hey").replace("improve", "transform").replace("help", "empower")
        
        # Apply custom instructions if provided
        if custom_instructions:
            # In a real implementation, this would use GPT to refine the message
            # based on custom instructions
            pass
        
        return {
            "content": content,
            "variables_used": variables_used,
            "personalization_factors": personalization_factors,
            "message_type": message_type,
            "tone": tone,
            "generated_at": datetime.utcnow().isoformat()
        }
    
    def _get_best_contact_time(self) -> str:
        """Generate a recommendation for the best time to contact"""
        days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
        day = random.choice(days)
        
        if random.random() > 0.5:
            return f"{day} morning, between 9-11 AM"
        else:
            return f"{day} afternoon, between 2-4 PM"
    
    def _generate_approach_recommendation(self, job_title: str, industry: str, pain_points: List[str]) -> str:
        """Generate a recommended approach based on prospect attributes"""
        if not pain_points:
            pain_points = random.sample(MOCK_PROFILE_INSIGHTS["pain_points"], 1)
            
        pain_point = pain_points[0]
        
        approaches = [
            f"Highlight how your solution helps {job_title}s in {industry} solve {pain_point.lower()}",
            f"Share a case study about how a similar {industry} company overcame {pain_point.lower()}",
            f"Ask about their experience with {pain_point.lower()} and offer to share insights",
            f"Mention industry trends in {industry} related to {pain_point.lower()}"
        ]
        
        return random.choice(approaches)
    
    def analyze_conversation(self, messages: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Analyze a conversation to extract insights and suggest next steps
        
        In a real implementation, this would use NLP to analyze the conversation,
        identify sentiment, extract key topics, and suggest follow-up actions.
        
        Args:
            messages: List of message dictionaries with content and metadata
            
        Returns:
            Dictionary with conversation analysis and recommendations
        """
        # Mock implementation for demonstration
        sentiment = random.choice(["positive", "neutral", "negative"])
        
        # Generate random insights based on sentiment
        if sentiment == "positive":
            key_insights = [
                "Prospect shows interest in learning more",
                "Mentioned specific pain points that align with our solution",
                "Asked questions about implementation or pricing"
            ]
            next_steps = [
                "Schedule a demo",
                "Share a case study relevant to their industry",
                "Introduce them to a customer success manager"
            ]
        elif sentiment == "neutral":
            key_insights = [
                "Prospect acknowledged your message but didn't show clear interest",
                "Didn't share specific pain points or challenges",
                "Conversation is still in early stages"
            ]
            next_steps = [
                "Share valuable content related to their industry",
                "Ask specific questions about their challenges",
                "Offer insights based on industry trends"
            ]
        else:  # negative
            key_insights = [
                "Prospect expressed they're not interested at this time",
                "Mentioned they're using a competitor solution",
                "Timing might not be right"
            ]
            next_steps = [
                "Thank them for their time and keep the door open",
                "Set a reminder to follow up in 3-6 months",
                "Ask if there's someone else in their organization who might be interested"
            ]
        
        return {
            "sentiment": sentiment,
            "key_insights": random.sample(key_insights, 2),
            "recommended_next_steps": random.sample(next_steps, 2),
            "analysis_timestamp": datetime.utcnow().isoformat()
        }

# Singleton instance for use throughout the application
ai_service = AIService()