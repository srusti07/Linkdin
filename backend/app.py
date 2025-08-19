from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime, timedelta
import os
import json
import uuid

# In a real application, you would use a proper database
# For this demo, we'll use in-memory storage

app = FastAPI(title="LinkedIn Sales Automation API")

# Configure CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----- Models -----

class UserBase(BaseModel):
    email: str
    first_name: str
    last_name: str
    company: str
    job_title: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: str
    created_at: datetime

    class Config:
        orm_mode = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class CampaignBase(BaseModel):
    name: str
    description: Optional[str] = None
    target_industry: Optional[str] = None
    target_job_roles: Optional[List[str]] = None
    target_company_size: Optional[str] = None
    target_region: Optional[str] = None
    outreach_goal: Optional[str] = None
    brand_voice: Optional[str] = None
    triggers: Optional[List[str]] = None

class CampaignCreate(CampaignBase):
    pass

class Campaign(CampaignBase):
    id: str
    user_id: str
    created_at: datetime
    status: str  # "draft", "active", "paused", "completed"
    stats: Dict[str, Any] = {}

    class Config:
        orm_mode = True

class ProspectBase(BaseModel):
    name: str
    job_title: str
    company: str
    linkedin_url: str
    industry: Optional[str] = None
    location: Optional[str] = None
    company_size: Optional[str] = None
    connection_status: Optional[str] = None  # "not_connected", "pending", "connected"
    notes: Optional[str] = None

class ProspectCreate(ProspectBase):
    pass

class Prospect(ProspectBase):
    id: str
    user_id: str
    campaign_id: Optional[str] = None
    created_at: datetime
    last_contacted: Optional[datetime] = None
    engagement_score: Optional[float] = None

    class Config:
        orm_mode = True

class MessageTemplateBase(BaseModel):
    name: str
    content: str
    category: Optional[str] = None  # "connection", "follow_up", "meeting_request", etc.
    variables: Optional[List[str]] = None

class MessageTemplateCreate(MessageTemplateBase):
    pass

class MessageTemplate(MessageTemplateBase):
    id: str
    user_id: str
    created_at: datetime
    last_modified: datetime

    class Config:
        orm_mode = True

class MessageBase(BaseModel):
    content: str
    message_type: str  # "connection", "follow_up", "custom"
    scheduled_for: Optional[datetime] = None

class MessageCreate(MessageBase):
    prospect_id: str
    template_id: Optional[str] = None

class Message(MessageBase):
    id: str
    user_id: str
    prospect_id: str
    campaign_id: Optional[str] = None
    template_id: Optional[str] = None
    created_at: datetime
    sent_at: Optional[datetime] = None
    status: str  # "draft", "scheduled", "sent", "failed"
    response: Optional[str] = None
    response_received_at: Optional[datetime] = None

    class Config:
        orm_mode = True

# ----- In-memory database -----

users_db = {}
prospects_db = {}
campaigns_db = {}
message_templates_db = {}
messages_db = {}

# ----- Authentication -----

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_user(email: str):
    if email in users_db:
        return users_db[email]
    return None

def authenticate_user(email: str, password: str):
    user = get_user(email)
    if not user:
        return False
    # In a real app, you would verify the hashed password
    if password != "password":  # Simplified for demo
        return False
    return user

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    # In a real app, you would use JWT to encode the token
    return json.dumps(to_encode)  # Simplified for demo

async def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        # In a real app, you would decode and verify the JWT
        payload = json.loads(token)  # Simplified for demo
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
        token_data = TokenData(email=email)
    except:
        raise credentials_exception
    user = get_user(email=token_data.email)
    if user is None:
        raise credentials_exception
    return user

# ----- Routes -----

@app.post("/token", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends()):
    user = authenticate_user(form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": user["email"]}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users/", response_model=User, status_code=status.HTTP_201_CREATED)
async def create_user(user: UserCreate):
    if user.email in users_db:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )
    user_id = str(uuid.uuid4())
    user_dict = user.dict()
    # In a real app, you would hash the password
    password = user_dict.pop("password")
    users_db[user.email] = {
        **user_dict,
        "id": user_id,
        "created_at": datetime.utcnow(),
    }
    return users_db[user.email]

@app.get("/users/me/", response_model=User)
async def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user

# ----- Campaign Routes -----

@app.post("/campaigns/", response_model=Campaign, status_code=status.HTTP_201_CREATED)
async def create_campaign(campaign: CampaignCreate, current_user: User = Depends(get_current_user)):
    campaign_id = str(uuid.uuid4())
    campaign_dict = campaign.dict()
    campaigns_db[campaign_id] = {
        **campaign_dict,
        "id": campaign_id,
        "user_id": current_user["id"],
        "created_at": datetime.utcnow(),
        "status": "draft",
        "stats": {
            "prospects": 0,
            "connection_requests": 0,
            "connections": 0,
            "messages_sent": 0,
            "responses": 0,
            "meetings": 0,
        },
    }
    return campaigns_db[campaign_id]

@app.get("/campaigns/", response_model=List[Campaign])
async def read_campaigns(current_user: User = Depends(get_current_user)):
    return [
        campaign for campaign in campaigns_db.values() 
        if campaign["user_id"] == current_user["id"]
    ]

@app.get("/campaigns/{campaign_id}", response_model=Campaign)
async def read_campaign(campaign_id: str, current_user: User = Depends(get_current_user)):
    if campaign_id not in campaigns_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Campaign not found",
        )
    campaign = campaigns_db[campaign_id]
    if campaign["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this campaign",
        )
    return campaign

@app.put("/campaigns/{campaign_id}", response_model=Campaign)
async def update_campaign(campaign_id: str, campaign: CampaignBase, current_user: User = Depends(get_current_user)):
    if campaign_id not in campaigns_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Campaign not found",
        )
    existing_campaign = campaigns_db[campaign_id]
    if existing_campaign["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this campaign",
        )
    update_data = campaign.dict(exclude_unset=True)
    for key, value in update_data.items():
        existing_campaign[key] = value
    return existing_campaign

@app.delete("/campaigns/{campaign_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_campaign(campaign_id: str, current_user: User = Depends(get_current_user)):
    if campaign_id not in campaigns_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Campaign not found",
        )
    campaign = campaigns_db[campaign_id]
    if campaign["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this campaign",
        )
    del campaigns_db[campaign_id]
    return None

# ----- Prospect Routes -----

@app.post("/prospects/", response_model=Prospect, status_code=status.HTTP_201_CREATED)
async def create_prospect(prospect: ProspectCreate, current_user: User = Depends(get_current_user)):
    prospect_id = str(uuid.uuid4())
    prospect_dict = prospect.dict()
    prospects_db[prospect_id] = {
        **prospect_dict,
        "id": prospect_id,
        "user_id": current_user["id"],
        "created_at": datetime.utcnow(),
        "connection_status": prospect_dict.get("connection_status", "not_connected"),
        "engagement_score": 0.0,
    }
    return prospects_db[prospect_id]

@app.get("/prospects/", response_model=List[Prospect])
async def read_prospects(current_user: User = Depends(get_current_user)):
    return [
        prospect for prospect in prospects_db.values() 
        if prospect["user_id"] == current_user["id"]
    ]

@app.get("/prospects/{prospect_id}", response_model=Prospect)
async def read_prospect(prospect_id: str, current_user: User = Depends(get_current_user)):
    if prospect_id not in prospects_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prospect not found",
        )
    prospect = prospects_db[prospect_id]
    if prospect["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this prospect",
        )
    return prospect

@app.put("/prospects/{prospect_id}", response_model=Prospect)
async def update_prospect(prospect_id: str, prospect: ProspectBase, current_user: User = Depends(get_current_user)):
    if prospect_id not in prospects_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prospect not found",
        )
    existing_prospect = prospects_db[prospect_id]
    if existing_prospect["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this prospect",
        )
    update_data = prospect.dict(exclude_unset=True)
    for key, value in update_data.items():
        existing_prospect[key] = value
    return existing_prospect

@app.delete("/prospects/{prospect_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_prospect(prospect_id: str, current_user: User = Depends(get_current_user)):
    if prospect_id not in prospects_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prospect not found",
        )
    prospect = prospects_db[prospect_id]
    if prospect["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this prospect",
        )
    del prospects_db[prospect_id]
    return None

# ----- Message Template Routes -----

@app.post("/message-templates/", response_model=MessageTemplate, status_code=status.HTTP_201_CREATED)
async def create_message_template(template: MessageTemplateCreate, current_user: User = Depends(get_current_user)):
    template_id = str(uuid.uuid4())
    template_dict = template.dict()
    now = datetime.utcnow()
    message_templates_db[template_id] = {
        **template_dict,
        "id": template_id,
        "user_id": current_user["id"],
        "created_at": now,
        "last_modified": now,
    }
    return message_templates_db[template_id]

@app.get("/message-templates/", response_model=List[MessageTemplate])
async def read_message_templates(current_user: User = Depends(get_current_user)):
    return [
        template for template in message_templates_db.values() 
        if template["user_id"] == current_user["id"]
    ]

@app.get("/message-templates/{template_id}", response_model=MessageTemplate)
async def read_message_template(template_id: str, current_user: User = Depends(get_current_user)):
    if template_id not in message_templates_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message template not found",
        )
    template = message_templates_db[template_id]
    if template["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this message template",
        )
    return template

@app.put("/message-templates/{template_id}", response_model=MessageTemplate)
async def update_message_template(template_id: str, template: MessageTemplateBase, current_user: User = Depends(get_current_user)):
    if template_id not in message_templates_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message template not found",
        )
    existing_template = message_templates_db[template_id]
    if existing_template["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this message template",
        )
    update_data = template.dict(exclude_unset=True)
    for key, value in update_data.items():
        existing_template[key] = value
    existing_template["last_modified"] = datetime.utcnow()
    return existing_template

@app.delete("/message-templates/{template_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_message_template(template_id: str, current_user: User = Depends(get_current_user)):
    if template_id not in message_templates_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message template not found",
        )
    template = message_templates_db[template_id]
    if template["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this message template",
        )
    del message_templates_db[template_id]
    return None

# ----- Message Routes -----

@app.post("/messages/", response_model=Message, status_code=status.HTTP_201_CREATED)
async def create_message(message: MessageCreate, current_user: User = Depends(get_current_user)):
    if message.prospect_id not in prospects_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prospect not found",
        )
    prospect = prospects_db[message.prospect_id]
    if prospect["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to message this prospect",
        )
    
    message_id = str(uuid.uuid4())
    message_dict = message.dict()
    prospect_id = message_dict.pop("prospect_id")
    template_id = message_dict.pop("template_id", None)
    
    now = datetime.utcnow()
    messages_db[message_id] = {
        **message_dict,
        "id": message_id,
        "user_id": current_user["id"],
        "prospect_id": prospect_id,
        "campaign_id": prospect.get("campaign_id"),
        "template_id": template_id,
        "created_at": now,
        "status": "draft" if message.scheduled_for else "sent",
        "sent_at": None if message.scheduled_for else now,
    }
    return messages_db[message_id]

@app.get("/messages/", response_model=List[Message])
async def read_messages(current_user: User = Depends(get_current_user)):
    return [
        message for message in messages_db.values() 
        if message["user_id"] == current_user["id"]
    ]

@app.get("/messages/{message_id}", response_model=Message)
async def read_message(message_id: str, current_user: User = Depends(get_current_user)):
    if message_id not in messages_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message not found",
        )
    message = messages_db[message_id]
    if message["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this message",
        )
    return message

@app.put("/messages/{message_id}", response_model=Message)
async def update_message(message_id: str, message: MessageBase, current_user: User = Depends(get_current_user)):
    if message_id not in messages_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message not found",
        )
    existing_message = messages_db[message_id]
    if existing_message["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this message",
        )
    if existing_message["status"] == "sent":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot update a message that has already been sent",
        )
    update_data = message.dict(exclude_unset=True)
    for key, value in update_data.items():
        existing_message[key] = value
    return existing_message

@app.delete("/messages/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_message(message_id: str, current_user: User = Depends(get_current_user)):
    if message_id not in messages_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Message not found",
        )
    message = messages_db[message_id]
    if message["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this message",
        )
    if message["status"] == "sent":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete a message that has already been sent",
        )
    del messages_db[message_id]
    return None

# ----- AI Routes -----

class AIMessageRequest(BaseModel):
    prospect_id: str
    campaign_id: Optional[str] = None
    message_type: str  # "connection", "follow_up", "meeting_request", etc.
    custom_instructions: Optional[str] = None

class AIMessageResponse(BaseModel):
    content: str
    variables_used: List[str] = []
    personalization_factors: List[str] = []

@app.post("/ai/generate-message/", response_model=AIMessageResponse)
async def generate_message(request: AIMessageRequest, current_user: User = Depends(get_current_user)):
    # In a real app, this would call an AI service like OpenAI
    # For demo purposes, we'll return a mock response
    
    if request.prospect_id not in prospects_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prospect not found",
        )
    prospect = prospects_db[request.prospect_id]
    
    if prospect["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this prospect",
        )
    
    campaign = None
    if request.campaign_id:
        if request.campaign_id not in campaigns_db:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Campaign not found",
            )
        campaign = campaigns_db[request.campaign_id]
        if campaign["user_id"] != current_user["id"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Not authorized to access this campaign",
            )
    
    # Mock AI-generated message based on prospect and message type
    if request.message_type == "connection":
        content = f"Hi {prospect['name']}, I noticed you're a {prospect['job_title']} at {prospect['company']}. I'm reaching out because I think our AI-powered sales automation tool could help streamline your outreach efforts. Would you be open to connecting?"
        variables_used = ["name", "job_title", "company"]
        personalization_factors = ["job role", "company name"]
    elif request.message_type == "follow_up":
        content = f"Hi {prospect['name']}, I wanted to follow up on my previous message. Our platform has helped {prospect['job_title']}s like yourself increase response rates by 40%. Would you have 15 minutes this week to discuss how it could work for {prospect['company']}?"
        variables_used = ["name", "job_title", "company"]
        personalization_factors = ["job role", "company name", "previous interaction"]
    elif request.message_type == "meeting_request":
        content = f"Hi {prospect['name']}, based on our previous conversation, I'd love to schedule a quick demo to show you how our tool can specifically help with the challenges at {prospect['company']}. Would you have time this Thursday or Friday?"
        variables_used = ["name", "company"]
        personalization_factors = ["company name", "previous conversation", "specific time proposal"]
    else:
        content = f"Hi {prospect['name']}, I hope this message finds you well. I wanted to reach out regarding our AI-powered sales automation platform that might be relevant for your work at {prospect['company']}."
        variables_used = ["name", "company"]
        personalization_factors = ["company name"]
    
    # If campaign info is available, incorporate it
    if campaign:
        if campaign.get("brand_voice") == "formal":
            content = content.replace("Hi", "Dear").replace("I'd love", "I would like").replace("quick demo", "brief demonstration")
        elif campaign.get("brand_voice") == "enthusiastic":
            content = content.replace("Hi", "Hey").replace("I think", "I'm excited to share how").replace("could help", "can transform")
    
    return {
        "content": content,
        "variables_used": variables_used,
        "personalization_factors": personalization_factors,
    }

class AIProspectAnalysisRequest(BaseModel):
    prospect_id: str

class AIProspectAnalysisResponse(BaseModel):
    insights: List[str]
    recommended_approach: str
    engagement_probability: float
    best_time_to_contact: Optional[str] = None

@app.post("/ai/analyze-prospect/", response_model=AIProspectAnalysisResponse)
async def analyze_prospect(request: AIProspectAnalysisRequest, current_user: User = Depends(get_current_user)):
    # In a real app, this would analyze the prospect's LinkedIn profile using NLP
    # For demo purposes, we'll return a mock response
    
    if request.prospect_id not in prospects_db:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Prospect not found",
        )
    prospect = prospects_db[request.prospect_id]
    
    if prospect["user_id"] != current_user["id"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to access this prospect",
        )
    
    # Mock AI analysis
    insights = [
        f"Works at {prospect['company']}, which is in the {prospect.get('industry', 'technology')} industry",
        f"Current role is {prospect['job_title']}, likely involved in decision-making",
        "Active on LinkedIn with regular posting activity",
        "Recently commented on posts about AI and automation",
        "Has previously engaged with content related to sales efficiency",
    ]
    
    recommended_approach = f"Highlight how your solution can help {prospect['job_title']}s at {prospect.get('industry', 'technology')} companies improve efficiency. Reference recent industry trends in AI adoption."
    
    # Calculate a mock engagement probability
    engagement_probability = 0.65  # 65% chance of engagement
    
    # Suggest best time to contact
    best_time_to_contact = "Tuesday or Wednesday morning, between 9-11 AM"
    
    return {
        "insights": insights,
        "recommended_approach": recommended_approach,
        "engagement_probability": engagement_probability,
        "best_time_to_contact": best_time_to_contact,
    }

# ----- Analytics Routes -----

class CampaignStats(BaseModel):
    campaign_id: str
    campaign_name: str
    prospects_count: int
    connection_requests_sent: int
    connections_made: int
    messages_sent: int
    responses_received: int
    meetings_booked: int
    connection_rate: float
    response_rate: float
    conversion_rate: float

@app.get("/analytics/campaigns/", response_model=List[CampaignStats])
async def get_campaign_stats(current_user: User = Depends(get_current_user)):
    # In a real app, this would query the database for actual stats
    # For demo purposes, we'll return mock data
    
    user_campaigns = [
        campaign for campaign in campaigns_db.values() 
        if campaign["user_id"] == current_user["id"]
    ]
    
    stats = []
    for campaign in user_campaigns:
        # Generate mock stats
        prospects_count = campaign["stats"].get("prospects", 0)
        connection_requests = campaign["stats"].get("connection_requests", 0)
        connections = campaign["stats"].get("connections", 0)
        messages_sent = campaign["stats"].get("messages_sent", 0)
        responses = campaign["stats"].get("responses", 0)
        meetings = campaign["stats"].get("meetings", 0)
        
        # Calculate rates
        connection_rate = connections / connection_requests if connection_requests > 0 else 0
        response_rate = responses / messages_sent if messages_sent > 0 else 0
        conversion_rate = meetings / responses if responses > 0 else 0
        
        stats.append({
            "campaign_id": campaign["id"],
            "campaign_name": campaign["name"],
            "prospects_count": prospects_count,
            "connection_requests_sent": connection_requests,
            "connections_made": connections,
            "messages_sent": messages_sent,
            "responses_received": responses,
            "meetings_booked": meetings,
            "connection_rate": connection_rate,
            "response_rate": response_rate,
            "conversion_rate": conversion_rate,
        })
    
    return stats

class TimeSeriesData(BaseModel):
    date: str
    value: float

class AnalyticsDashboard(BaseModel):
    total_prospects: int
    total_connections: int
    total_messages: int
    total_responses: int
    total_meetings: int
    overall_connection_rate: float
    overall_response_rate: float
    overall_conversion_rate: float
    connection_trend: List[TimeSeriesData]
    response_trend: List[TimeSeriesData]
    best_performing_campaign: Optional[str] = None
    best_performing_template: Optional[str] = None

@app.get("/analytics/dashboard/", response_model=AnalyticsDashboard)
async def get_analytics_dashboard(current_user: User = Depends(get_current_user)):
    # In a real app, this would query the database for actual analytics
    # For demo purposes, we'll return mock data
    
    # Mock total counts
    total_prospects = 120
    total_connections = 78
    total_messages = 210
    total_responses = 45
    total_meetings = 12
    
    # Calculate overall rates
    overall_connection_rate = total_connections / total_prospects if total_prospects > 0 else 0
    overall_response_rate = total_responses / total_messages if total_messages > 0 else 0
    overall_conversion_rate = total_meetings / total_responses if total_responses > 0 else 0
    
    # Generate mock time series data for the last 7 days
    today = datetime.utcnow().date()
    connection_trend = []
    response_trend = []
    
    for i in range(7):
        date = (today - timedelta(days=i)).isoformat()
        connection_trend.append({
            "date": date,
            "value": 0.5 + 0.1 * (i % 3)  # Random connection rate between 0.5 and 0.7
        })
        response_trend.append({
            "date": date,
            "value": 0.2 + 0.05 * (i % 4)  # Random response rate between 0.2 and 0.35
        })
    
    # Reverse to get chronological order
    connection_trend.reverse()
    response_trend.reverse()
    
    return {
        "total_prospects": total_prospects,
        "total_connections": total_connections,
        "total_messages": total_messages,
        "total_responses": total_responses,
        "total_meetings": total_meetings,
        "overall_connection_rate": overall_connection_rate,
        "overall_response_rate": overall_response_rate,
        "overall_conversion_rate": overall_conversion_rate,
        "connection_trend": connection_trend,
        "response_trend": response_trend,
        "best_performing_campaign": "Enterprise SaaS Outreach",
        "best_performing_template": "Value Proposition - Tech Industry",
    }

# ----- LinkedIn Integration Routes -----

class LinkedInCredentials(BaseModel):
    access_token: str
    expires_at: datetime

class LinkedInProfile(BaseModel):
    id: str
    name: str
    email: str
    profile_url: str
    profile_picture: Optional[str] = None
    headline: Optional[str] = None
    company: Optional[str] = None
    industry: Optional[str] = None

@app.post("/linkedin/connect/", response_model=LinkedInProfile)
async def connect_linkedin(credentials: LinkedInCredentials, current_user: User = Depends(get_current_user)):
    # In a real app, this would validate the LinkedIn token and store it securely
    # For demo purposes, we'll return a mock profile
    
    # Mock LinkedIn profile data
    profile = {
        "id": "linkedin123456",
        "name": f"{current_user['first_name']} {current_user['last_name']}",
        "email": current_user["email"],
        "profile_url": f"https://www.linkedin.com/in/{current_user['first_name'].lower()}{current_user['last_name'].lower()}",
        "profile_picture": "https://example.com/profile.jpg",
        "headline": f"{current_user['job_title']} at {current_user['company']}",
        "company": current_user["company"],
        "industry": "Computer Software",
    }
    
    return profile

class LinkedInSearchRequest(BaseModel):
    keywords: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    company_name: Optional[str] = None
    industry: Optional[str] = None
    title: Optional[str] = None
    location: Optional[str] = None
    limit: int = 10

class LinkedInSearchResult(BaseModel):
    id: str
    name: str
    profile_url: str
    profile_picture: Optional[str] = None
    headline: Optional[str] = None
    company: Optional[str] = None
    industry: Optional[str] = None
    location: Optional[str] = None
    connection_degree: Optional[int] = None

@app.post("/linkedin/search/", response_model=List[LinkedInSearchResult])
async def search_linkedin(search: LinkedInSearchRequest, current_user: User = Depends(get_current_user)):
    # In a real app, this would search LinkedIn using their API
    # For demo purposes, we'll return mock results
    
    # Generate mock search results
    results = []
    for i in range(search.limit):
        first_name = ["John", "Jane", "Michael", "Sarah", "David", "Emily", "Robert", "Jennifer"][i % 8]
        last_name = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Miller", "Davis", "Garcia"][i % 8]
        company = ["Acme Inc", "Tech Solutions", "Global Innovations", "Future Systems", "Enterprise Corp"][i % 5]
        industry = ["Technology", "Software", "Marketing", "Finance", "Healthcare"][i % 5]
        title = ["CEO", "CTO", "Marketing Director", "Sales Manager", "Product Manager"][i % 5]
        location = ["New York", "San Francisco", "London", "Berlin", "Tokyo"][i % 5]
        
        # Filter based on search criteria
        if search.company_name and search.company_name.lower() not in company.lower():
            continue
        if search.industry and search.industry.lower() not in industry.lower():
            continue
        if search.title and search.title.lower() not in title.lower():
            continue
        if search.location and search.location.lower() not in location.lower():
            continue
        if search.first_name and search.first_name.lower() not in first_name.lower():
            continue
        if search.last_name and search.last_name.lower() not in last_name.lower():
            continue
        
        results.append({
            "id": f"linkedin{100000 + i}",
            "name": f"{first_name} {last_name}",
            "profile_url": f"https://www.linkedin.com/in/{first_name.lower()}{last_name.lower()}",
            "profile_picture": f"https://example.com/profile{i}.jpg",
            "headline": f"{title} at {company}",
            "company": company,
            "industry": industry,
            "location": location,
            "connection_degree": (i % 3) + 1,  # 1st, 2nd, or 3rd degree connection
        })
    
    return results

# ----- Main -----

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)