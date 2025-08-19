import os
import time
import random
import threading
import logging
from typing import Dict, List, Any, Optional, Callable, Union
from datetime import datetime, timedelta
import uuid

# In a production environment, you would use Celery or another task queue
# from celery import Celery

class SchedulerService:
    """Service for scheduling and executing tasks
    
    This is a simplified implementation using threading.
    In a production environment, this would use Celery or another task queue.
    """
    
    def __init__(self):
        """Initialize the scheduler service"""
        self.tasks = {}  # Dictionary to store scheduled tasks
        self.running = False
        self.thread = None
        self.logger = logging.getLogger(__name__)
        
        # Configure logging
        logging.basicConfig(
            level=logging.INFO,
            format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
        )
    
    def start(self):
        """Start the scheduler"""
        if self.running:
            return
        
        self.running = True
        self.thread = threading.Thread(target=self._run)
        self.thread.daemon = True
        self.thread.start()
        self.logger.info("Scheduler started")
    
    def stop(self):
        """Stop the scheduler"""
        self.running = False
        if self.thread:
            self.thread.join(timeout=5.0)
            self.thread = None
        self.logger.info("Scheduler stopped")
    
    def _run(self):
        """Main scheduler loop"""
        while self.running:
            now = datetime.utcnow()
            tasks_to_run = []
            tasks_to_remove = []
            
            # Find tasks that need to be executed
            for task_id, task in self.tasks.items():
                if task["execute_at"] <= now:
                    tasks_to_run.append(task)
                    
                    # If the task is not recurring, mark it for removal
                    if not task.get("recurring"):
                        tasks_to_remove.append(task_id)
                    else:
                        # Update the next execution time for recurring tasks
                        self.tasks[task_id]["execute_at"] = now + task["interval"]
            
            # Execute tasks
            for task in tasks_to_run:
                try:
                    self._execute_task(task)
                except Exception as e:
                    self.logger.error(f"Error executing task {task['id']}: {str(e)}")
            
            # Remove completed non-recurring tasks
            for task_id in tasks_to_remove:
                del self.tasks[task_id]
            
            # Sleep for a short time to avoid high CPU usage
            time.sleep(1)
    
    def _execute_task(self, task):
        """Execute a scheduled task
        
        Args:
            task: Task dictionary
        """
        self.logger.info(f"Executing task {task['id']} - {task['name']}")
        
        try:
            # Execute the task function with the provided arguments
            result = task["function"](**task["kwargs"])
            
            # Call the callback function if provided
            if task.get("callback"):
                task["callback"](result)
                
            self.logger.info(f"Task {task['id']} executed successfully")
            return result
        except Exception as e:
            self.logger.error(f"Error in task {task['id']}: {str(e)}")
            raise
    
    def schedule_task(self, name: str, function: Callable, execute_at: datetime, 
                     kwargs: Optional[Dict[str, Any]] = None, 
                     callback: Optional[Callable] = None) -> str:
        """Schedule a one-time task
        
        Args:
            name: Task name
            function: Function to execute
            execute_at: When to execute the task
            kwargs: Keyword arguments to pass to the function
            callback: Optional callback function to call with the result
            
        Returns:
            Task ID
        """
        task_id = str(uuid.uuid4())
        
        self.tasks[task_id] = {
            "id": task_id,
            "name": name,
            "function": function,
            "execute_at": execute_at,
            "kwargs": kwargs or {},
            "callback": callback,
            "recurring": False,
            "created_at": datetime.utcnow()
        }
        
        self.logger.info(f"Scheduled task {task_id} - {name} for {execute_at}")
        return task_id
    
    def schedule_recurring_task(self, name: str, function: Callable, interval: timedelta,
                              kwargs: Optional[Dict[str, Any]] = None,
                              callback: Optional[Callable] = None,
                              start_at: Optional[datetime] = None) -> str:
        """Schedule a recurring task
        
        Args:
            name: Task name
            function: Function to execute
            interval: Time interval between executions
            kwargs: Keyword arguments to pass to the function
            callback: Optional callback function to call with the result
            start_at: When to start executing the task (defaults to now)
            
        Returns:
            Task ID
        """
        task_id = str(uuid.uuid4())
        
        self.tasks[task_id] = {
            "id": task_id,
            "name": name,
            "function": function,
            "execute_at": start_at or datetime.utcnow(),
            "interval": interval,
            "kwargs": kwargs or {},
            "callback": callback,
            "recurring": True,
            "created_at": datetime.utcnow()
        }
        
        self.logger.info(f"Scheduled recurring task {task_id} - {name} with interval {interval}")
        return task_id
    
    def cancel_task(self, task_id: str) -> bool:
        """Cancel a scheduled task
        
        Args:
            task_id: Task ID
            
        Returns:
            Boolean indicating success
        """
        if task_id not in self.tasks:
            return False
        
        del self.tasks[task_id]
        self.logger.info(f"Cancelled task {task_id}")
        return True
    
    def get_task(self, task_id: str) -> Optional[Dict[str, Any]]:
        """Get information about a scheduled task
        
        Args:
            task_id: Task ID
            
        Returns:
            Task dictionary or None if not found
        """
        if task_id not in self.tasks:
            return None
        
        task = self.tasks[task_id].copy()
        # Remove the function and callback references as they're not serializable
        task.pop("function", None)
        task.pop("callback", None)
        return task
    
    def get_all_tasks(self) -> List[Dict[str, Any]]:
        """Get information about all scheduled tasks
        
        Returns:
            List of task dictionaries
        """
        tasks = []
        for task_id, task in self.tasks.items():
            task_info = task.copy()
            # Remove the function and callback references as they're not serializable
            task_info.pop("function", None)
            task_info.pop("callback", None)
            tasks.append(task_info)
        return tasks

# Helper functions for LinkedIn automation

def calculate_optimal_send_time(prospect_data: Dict[str, Any]) -> datetime:
    """Calculate the optimal time to send a message to a prospect
    
    This is a simplified implementation. In a real system, this would use
    machine learning to determine the best time based on the prospect's
    activity patterns, timezone, and other factors.
    
    Args:
        prospect_data: Prospect data dictionary
        
    Returns:
        Datetime object representing the optimal send time
    """
    # Get the prospect's timezone or default to UTC
    timezone_offset = 0  # Default to UTC
    if prospect_data.get("location") and isinstance(prospect_data["location"], dict):
        location = prospect_data["location"]
        if location.get("country") == "United States":
            if location.get("city") in ["New York", "Boston", "Miami"]:
                timezone_offset = -5  # Eastern Time
            elif location.get("city") in ["Chicago", "Dallas"]:
                timezone_offset = -6  # Central Time
            elif location.get("city") in ["Denver", "Phoenix"]:
                timezone_offset = -7  # Mountain Time
            elif location.get("city") in ["Los Angeles", "San Francisco", "Seattle"]:
                timezone_offset = -8  # Pacific Time
    
    # Get the current time in the prospect's timezone
    now = datetime.utcnow() + timedelta(hours=timezone_offset)
    
    # Determine the best time to send based on the prospect's activity level
    activity_level = prospect_data.get("activityLevel", "medium")
    
    # For high activity users, send during business hours
    if activity_level == "high":
        # If it's currently outside business hours, schedule for the next business day
        if now.hour < 9 or now.hour >= 17 or now.weekday() >= 5:  # Weekend or outside 9am-5pm
            # Move to the next business day at 9am
            days_to_add = 1
            if now.weekday() >= 4:  # Friday or Saturday
                days_to_add = 7 - now.weekday()
            
            next_business_day = now.replace(hour=9, minute=0, second=0, microsecond=0) + timedelta(days=days_to_add)
            return next_business_day - timedelta(hours=timezone_offset)  # Convert back to UTC
        else:
            # Send within the next hour
            return datetime.utcnow() + timedelta(minutes=random.randint(15, 60))
    
    # For medium activity users, send during lunch or early evening
    elif activity_level == "medium":
        # If it's currently morning, schedule for lunch time
        if now.hour < 12:
            lunch_time = now.replace(hour=12, minute=random.randint(0, 30), second=0, microsecond=0)
            return lunch_time - timedelta(hours=timezone_offset)  # Convert back to UTC
        # If it's currently afternoon, schedule for early evening
        elif now.hour < 17:
            evening_time = now.replace(hour=17, minute=random.randint(30, 59), second=0, microsecond=0)
            return evening_time - timedelta(hours=timezone_offset)  # Convert back to UTC
        else:
            # Schedule for lunch time tomorrow
            next_day = now.replace(hour=12, minute=random.randint(0, 30), second=0, microsecond=0) + timedelta(days=1)
            return next_day - timedelta(hours=timezone_offset)  # Convert back to UTC
    
    # For low activity users, send during weekends or evenings
    else:  # low activity
        # If it's currently a weekday, schedule for the evening
        if now.weekday() < 5:
            evening_time = now.replace(hour=19, minute=random.randint(0, 59), second=0, microsecond=0)
            return evening_time - timedelta(hours=timezone_offset)  # Convert back to UTC
        else:
            # It's a weekend, schedule for mid-day
            mid_day = now.replace(hour=14, minute=random.randint(0, 59), second=0, microsecond=0)
            return mid_day - timedelta(hours=timezone_offset)  # Convert back to UTC

def add_human_delay() -> timedelta:
    """Add a random delay to simulate human behavior
    
    Returns:
        Timedelta object representing the delay
    """
    # Base delay between 30 seconds and 5 minutes
    base_delay_seconds = random.randint(30, 300)
    
    # Occasionally add a longer delay (10% chance)
    if random.random() < 0.1:
        base_delay_seconds += random.randint(300, 1800)  # Add 5-30 minutes
    
    return timedelta(seconds=base_delay_seconds)

# Singleton instance for use throughout the application
scheduler_service = SchedulerService()