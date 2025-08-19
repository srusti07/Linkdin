from typing import Dict, List, Any, Optional, Union
from datetime import datetime, timedelta
import uuid
import json

# In a production environment, you would use a real database like PostgreSQL
# import psycopg2
# from sqlalchemy import create_engine, Column, Integer, String, DateTime, ForeignKey
# from sqlalchemy.ext.declarative import declarative_base
# from sqlalchemy.orm import sessionmaker, relationship

class DatabaseService:
    """Service for handling database operations
    
    This is a mock implementation using in-memory dictionaries.
    In a production environment, this would use a real database.
    """
    
    def __init__(self):
        """Initialize the database service with in-memory storage"""
        # In-memory storage for demonstration
        self.users = {}
        self.campaigns = {}
        self.prospects = {}
        self.message_templates = {}
        self.messages = {}
        self.connections = {}
        self.analytics = {}
    
    # User operations
    def create_user(self, user_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new user
        
        Args:
            user_data: User data dictionary
            
        Returns:
            Created user dictionary
        """
        user_id = str(uuid.uuid4())
        user = {
            "id": user_id,
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            **user_data
        }
        self.users[user_id] = user
        return user
    
    def get_user(self, user_id: str) -> Optional[Dict[str, Any]]:
        """Get a user by ID
        
        Args:
            user_id: User ID
            
        Returns:
            User dictionary or None if not found
        """
        return self.users.get(user_id)
    
    def update_user(self, user_id: str, user_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update a user
        
        Args:
            user_id: User ID
            user_data: Updated user data
            
        Returns:
            Updated user dictionary or None if not found
        """
        if user_id not in self.users:
            return None
        
        user = self.users[user_id]
        updated_user = {
            **user,
            **user_data,
            "updated_at": datetime.utcnow().isoformat()
        }
        self.users[user_id] = updated_user
        return updated_user
    
    def delete_user(self, user_id: str) -> bool:
        """Delete a user
        
        Args:
            user_id: User ID
            
        Returns:
            Boolean indicating success
        """
        if user_id not in self.users:
            return False
        
        del self.users[user_id]
        return True
    
    def get_user_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        """Get a user by email
        
        Args:
            email: User email
            
        Returns:
            User dictionary or None if not found
        """
        for user in self.users.values():
            if user.get("email") == email:
                return user
        return None
    
    # Campaign operations
    def create_campaign(self, user_id: str, campaign_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new campaign
        
        Args:
            user_id: User ID
            campaign_data: Campaign data dictionary
            
        Returns:
            Created campaign dictionary
        """
        campaign_id = str(uuid.uuid4())
        campaign = {
            "id": campaign_id,
            "user_id": user_id,
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            "status": "draft",  # draft, active, paused, completed
            **campaign_data
        }
        self.campaigns[campaign_id] = campaign
        return campaign
    
    def get_campaign(self, campaign_id: str) -> Optional[Dict[str, Any]]:
        """Get a campaign by ID
        
        Args:
            campaign_id: Campaign ID
            
        Returns:
            Campaign dictionary or None if not found
        """
        return self.campaigns.get(campaign_id)
    
    def update_campaign(self, campaign_id: str, campaign_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update a campaign
        
        Args:
            campaign_id: Campaign ID
            campaign_data: Updated campaign data
            
        Returns:
            Updated campaign dictionary or None if not found
        """
        if campaign_id not in self.campaigns:
            return None
        
        campaign = self.campaigns[campaign_id]
        updated_campaign = {
            **campaign,
            **campaign_data,
            "updated_at": datetime.utcnow().isoformat()
        }
        self.campaigns[campaign_id] = updated_campaign
        return updated_campaign
    
    def delete_campaign(self, campaign_id: str) -> bool:
        """Delete a campaign
        
        Args:
            campaign_id: Campaign ID
            
        Returns:
            Boolean indicating success
        """
        if campaign_id not in self.campaigns:
            return False
        
        del self.campaigns[campaign_id]
        return True
    
    def get_user_campaigns(self, user_id: str) -> List[Dict[str, Any]]:
        """Get all campaigns for a user
        
        Args:
            user_id: User ID
            
        Returns:
            List of campaign dictionaries
        """
        return [campaign for campaign in self.campaigns.values() if campaign.get("user_id") == user_id]
    
    # Prospect operations
    def create_prospect(self, user_id: str, prospect_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new prospect
        
        Args:
            user_id: User ID
            prospect_data: Prospect data dictionary
            
        Returns:
            Created prospect dictionary
        """
        prospect_id = str(uuid.uuid4())
        prospect = {
            "id": prospect_id,
            "user_id": user_id,
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            "status": "new",  # new, contacted, connected, responded, converted, archived
            **prospect_data
        }
        self.prospects[prospect_id] = prospect
        return prospect
    
    def get_prospect(self, prospect_id: str) -> Optional[Dict[str, Any]]:
        """Get a prospect by ID
        
        Args:
            prospect_id: Prospect ID
            
        Returns:
            Prospect dictionary or None if not found
        """
        return self.prospects.get(prospect_id)
    
    def update_prospect(self, prospect_id: str, prospect_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update a prospect
        
        Args:
            prospect_id: Prospect ID
            prospect_data: Updated prospect data
            
        Returns:
            Updated prospect dictionary or None if not found
        """
        if prospect_id not in self.prospects:
            return None
        
        prospect = self.prospects[prospect_id]
        updated_prospect = {
            **prospect,
            **prospect_data,
            "updated_at": datetime.utcnow().isoformat()
        }
        self.prospects[prospect_id] = updated_prospect
        return updated_prospect
    
    def delete_prospect(self, prospect_id: str) -> bool:
        """Delete a prospect
        
        Args:
            prospect_id: Prospect ID
            
        Returns:
            Boolean indicating success
        """
        if prospect_id not in self.prospects:
            return False
        
        del self.prospects[prospect_id]
        return True
    
    def get_user_prospects(self, user_id: str, filters: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        """Get all prospects for a user with optional filtering
        
        Args:
            user_id: User ID
            filters: Optional dictionary of filters
            
        Returns:
            List of prospect dictionaries
        """
        prospects = [prospect for prospect in self.prospects.values() if prospect.get("user_id") == user_id]
        
        if not filters:
            return prospects
        
        filtered_prospects = []
        for prospect in prospects:
            match = True
            for key, value in filters.items():
                if key not in prospect or prospect[key] != value:
                    match = False
                    break
            if match:
                filtered_prospects.append(prospect)
        
        return filtered_prospects
    
    def get_campaign_prospects(self, campaign_id: str) -> List[Dict[str, Any]]:
        """Get all prospects for a campaign
        
        Args:
            campaign_id: Campaign ID
            
        Returns:
            List of prospect dictionaries
        """
        return [prospect for prospect in self.prospects.values() if prospect.get("campaign_id") == campaign_id]
    
    # Message template operations
    def create_message_template(self, user_id: str, template_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new message template
        
        Args:
            user_id: User ID
            template_data: Template data dictionary
            
        Returns:
            Created template dictionary
        """
        template_id = str(uuid.uuid4())
        template = {
            "id": template_id,
            "user_id": user_id,
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            **template_data
        }
        self.message_templates[template_id] = template
        return template
    
    def get_message_template(self, template_id: str) -> Optional[Dict[str, Any]]:
        """Get a message template by ID
        
        Args:
            template_id: Template ID
            
        Returns:
            Template dictionary or None if not found
        """
        return self.message_templates.get(template_id)
    
    def update_message_template(self, template_id: str, template_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update a message template
        
        Args:
            template_id: Template ID
            template_data: Updated template data
            
        Returns:
            Updated template dictionary or None if not found
        """
        if template_id not in self.message_templates:
            return None
        
        template = self.message_templates[template_id]
        updated_template = {
            **template,
            **template_data,
            "updated_at": datetime.utcnow().isoformat()
        }
        self.message_templates[template_id] = updated_template
        return updated_template
    
    def delete_message_template(self, template_id: str) -> bool:
        """Delete a message template
        
        Args:
            template_id: Template ID
            
        Returns:
            Boolean indicating success
        """
        if template_id not in self.message_templates:
            return False
        
        del self.message_templates[template_id]
        return True
    
    def get_user_message_templates(self, user_id: str, category: Optional[str] = None) -> List[Dict[str, Any]]:
        """Get all message templates for a user with optional category filtering
        
        Args:
            user_id: User ID
            category: Optional template category
            
        Returns:
            List of template dictionaries
        """
        templates = [template for template in self.message_templates.values() if template.get("user_id") == user_id]
        
        if category:
            templates = [template for template in templates if template.get("category") == category]
        
        return templates
    
    # Message operations
    def create_message(self, user_id: str, message_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new message
        
        Args:
            user_id: User ID
            message_data: Message data dictionary
            
        Returns:
            Created message dictionary
        """
        message_id = str(uuid.uuid4())
        message = {
            "id": message_id,
            "user_id": user_id,
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            "status": "pending",  # pending, sent, delivered, read, replied
            **message_data
        }
        self.messages[message_id] = message
        return message
    
    def get_message(self, message_id: str) -> Optional[Dict[str, Any]]:
        """Get a message by ID
        
        Args:
            message_id: Message ID
            
        Returns:
            Message dictionary or None if not found
        """
        return self.messages.get(message_id)
    
    def update_message(self, message_id: str, message_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update a message
        
        Args:
            message_id: Message ID
            message_data: Updated message data
            
        Returns:
            Updated message dictionary or None if not found
        """
        if message_id not in self.messages:
            return None
        
        message = self.messages[message_id]
        updated_message = {
            **message,
            **message_data,
            "updated_at": datetime.utcnow().isoformat()
        }
        self.messages[message_id] = updated_message
        return updated_message
    
    def delete_message(self, message_id: str) -> bool:
        """Delete a message
        
        Args:
            message_id: Message ID
            
        Returns:
            Boolean indicating success
        """
        if message_id not in self.messages:
            return False
        
        del self.messages[message_id]
        return True
    
    def get_prospect_messages(self, prospect_id: str) -> List[Dict[str, Any]]:
        """Get all messages for a prospect
        
        Args:
            prospect_id: Prospect ID
            
        Returns:
            List of message dictionaries
        """
        return [message for message in self.messages.values() if message.get("prospect_id") == prospect_id]
    
    def get_campaign_messages(self, campaign_id: str) -> List[Dict[str, Any]]:
        """Get all messages for a campaign
        
        Args:
            campaign_id: Campaign ID
            
        Returns:
            List of message dictionaries
        """
        return [message for message in self.messages.values() if message.get("campaign_id") == campaign_id]
    
    # Connection operations
    def create_connection(self, user_id: str, connection_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new connection record
        
        Args:
            user_id: User ID
            connection_data: Connection data dictionary
            
        Returns:
            Created connection dictionary
        """
        connection_id = str(uuid.uuid4())
        connection = {
            "id": connection_id,
            "user_id": user_id,
            "created_at": datetime.utcnow().isoformat(),
            "updated_at": datetime.utcnow().isoformat(),
            "status": "pending",  # pending, accepted, rejected
            **connection_data
        }
        self.connections[connection_id] = connection
        return connection
    
    def get_connection(self, connection_id: str) -> Optional[Dict[str, Any]]:
        """Get a connection by ID
        
        Args:
            connection_id: Connection ID
            
        Returns:
            Connection dictionary or None if not found
        """
        return self.connections.get(connection_id)
    
    def update_connection(self, connection_id: str, connection_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update a connection
        
        Args:
            connection_id: Connection ID
            connection_data: Updated connection data
            
        Returns:
            Updated connection dictionary or None if not found
        """
        if connection_id not in self.connections:
            return None
        
        connection = self.connections[connection_id]
        updated_connection = {
            **connection,
            **connection_data,
            "updated_at": datetime.utcnow().isoformat()
        }
        self.connections[connection_id] = updated_connection
        return updated_connection
    
    def get_prospect_connection(self, prospect_id: str) -> Optional[Dict[str, Any]]:
        """Get the connection record for a prospect
        
        Args:
            prospect_id: Prospect ID
            
        Returns:
            Connection dictionary or None if not found
        """
        for connection in self.connections.values():
            if connection.get("prospect_id") == prospect_id:
                return connection
        return None
    
    # Analytics operations
    def record_analytics_event(self, user_id: str, event_type: str, event_data: Dict[str, Any]) -> Dict[str, Any]:
        """Record an analytics event
        
        Args:
            user_id: User ID
            event_type: Type of event
            event_data: Event data dictionary
            
        Returns:
            Created event dictionary
        """
        event_id = str(uuid.uuid4())
        event = {
            "id": event_id,
            "user_id": user_id,
            "event_type": event_type,
            "timestamp": datetime.utcnow().isoformat(),
            **event_data
        }
        
        if user_id not in self.analytics:
            self.analytics[user_id] = []
        
        self.analytics[user_id].append(event)
        return event
    
    def get_user_analytics(self, user_id: str, event_type: Optional[str] = None, 
                          start_date: Optional[str] = None, end_date: Optional[str] = None) -> List[Dict[str, Any]]:
        """Get analytics events for a user with optional filtering
        
        Args:
            user_id: User ID
            event_type: Optional event type filter
            start_date: Optional start date filter (ISO format)
            end_date: Optional end date filter (ISO format)
            
        Returns:
            List of event dictionaries
        """
        if user_id not in self.analytics:
            return []
        
        events = self.analytics[user_id]
        
        if event_type:
            events = [event for event in events if event.get("event_type") == event_type]
        
        if start_date:
            start_datetime = datetime.fromisoformat(start_date)
            events = [event for event in events if datetime.fromisoformat(event.get("timestamp")) >= start_datetime]
        
        if end_date:
            end_datetime = datetime.fromisoformat(end_date)
            events = [event for event in events if datetime.fromisoformat(event.get("timestamp")) <= end_datetime]
        
        return events
    
    def get_campaign_analytics(self, campaign_id: str) -> Dict[str, Any]:
        """Get aggregated analytics for a campaign
        
        Args:
            campaign_id: Campaign ID
            
        Returns:
            Dictionary with campaign analytics
        """
        # In a real implementation, this would query the database for analytics data
        # For demonstration, we'll return mock data
        campaign = self.get_campaign(campaign_id)
        if not campaign:
            return {}
        
        # Get all prospects for this campaign
        prospects = self.get_campaign_prospects(campaign_id)
        total_prospects = len(prospects)
        
        # Count prospects by status
        status_counts = {}
        for prospect in prospects:
            status = prospect.get("status", "new")
            status_counts[status] = status_counts.get(status, 0) + 1
        
        # Get all messages for this campaign
        messages = self.get_campaign_messages(campaign_id)
        total_messages = len(messages)
        
        # Count messages by status
        message_status_counts = {}
        for message in messages:
            status = message.get("status", "pending")
            message_status_counts[status] = message_status_counts.get(status, 0) + 1
        
        # Calculate rates
        connection_rate = status_counts.get("connected", 0) / total_prospects if total_prospects > 0 else 0
        response_rate = status_counts.get("responded", 0) / status_counts.get("connected", 0) if status_counts.get("connected", 0) > 0 else 0
        conversion_rate = status_counts.get("converted", 0) / status_counts.get("responded", 0) if status_counts.get("responded", 0) > 0 else 0
        
        return {
            "campaign_id": campaign_id,
            "campaign_name": campaign.get("name", ""),
            "total_prospects": total_prospects,
            "status_counts": status_counts,
            "total_messages": total_messages,
            "message_status_counts": message_status_counts,
            "connection_rate": connection_rate,
            "response_rate": response_rate,
            "conversion_rate": conversion_rate,
            "generated_at": datetime.utcnow().isoformat()
        }
    
    def get_user_dashboard_analytics(self, user_id: str) -> Dict[str, Any]:
        """Get aggregated analytics for a user's dashboard
        
        Args:
            user_id: User ID
            
        Returns:
            Dictionary with dashboard analytics
        """
        # In a real implementation, this would query the database for analytics data
        # For demonstration, we'll return mock data
        
        # Get all campaigns for this user
        campaigns = self.get_user_campaigns(user_id)
        total_campaigns = len(campaigns)
        active_campaigns = len([c for c in campaigns if c.get("status") == "active"])
        
        # Get all prospects for this user
        prospects = self.get_user_prospects(user_id)
        total_prospects = len(prospects)
        
        # Count prospects by status
        status_counts = {}
        for prospect in prospects:
            status = prospect.get("status", "new")
            status_counts[status] = status_counts.get(status, 0) + 1
        
        # Calculate overall rates
        connection_rate = status_counts.get("connected", 0) / total_prospects if total_prospects > 0 else 0
        response_rate = status_counts.get("responded", 0) / status_counts.get("connected", 0) if status_counts.get("connected", 0) > 0 else 0
        conversion_rate = status_counts.get("converted", 0) / status_counts.get("responded", 0) if status_counts.get("responded", 0) > 0 else 0
        
        # Generate time series data for the last 30 days
        today = datetime.utcnow().date()
        date_range = [(today - timedelta(days=i)).isoformat() for i in range(29, -1, -1)]
        
        # Mock time series data
        connection_trend = []
        response_trend = []
        conversion_trend = []
        
        for date in date_range:
            connection_trend.append({
                "date": date,
                "value": round(connection_rate * (0.8 + 0.4 * (hash(date) % 100) / 100), 2)
            })
            
            response_trend.append({
                "date": date,
                "value": round(response_rate * (0.8 + 0.4 * (hash(date + "r") % 100) / 100), 2)
            })
            
            conversion_trend.append({
                "date": date,
                "value": round(conversion_rate * (0.8 + 0.4 * (hash(date + "c") % 100) / 100), 2)
            })
        
        return {
            "user_id": user_id,
            "total_campaigns": total_campaigns,
            "active_campaigns": active_campaigns,
            "total_prospects": total_prospects,
            "status_counts": status_counts,
            "connection_rate": connection_rate,
            "response_rate": response_rate,
            "conversion_rate": conversion_rate,
            "connection_trend": connection_trend,
            "response_trend": response_trend,
            "conversion_trend": conversion_trend,
            "generated_at": datetime.utcnow().isoformat()
        }

# Singleton instance for use throughout the application
database_service = DatabaseService()