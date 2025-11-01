
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths } from 'date-fns';

const events = [
  {
    id: 1,
    title: "Monthly Inventory Check",
    date: new Date("2023-05-15"),
    time: "09:00 - 11:30",
    type: "inventory"
  },
  {
    id: 2,
    title: "Supplier Meeting - ABC Corp",
    date: new Date("2023-05-18"),
    time: "14:00 - 15:00",
    type: "meeting"
  },
  {
    id: 3,
    title: "Quarterly Financial Review",
    date: new Date("2023-05-20"),
    time: "10:00 - 12:00",
    type: "financial"
  },
  {
    id: 4,
    title: "Staff Training Session",
    date: new Date("2023-05-22"),
    time: "13:30 - 16:00",
    type: "training"
  },
  {
    id: 5,
    title: "New Product Launch Planning",
    date: new Date("2023-05-25"),
    time: "11:00 - 12:30",
    type: "planning"
  }
];

const CalendarPage: React.FC = () => {
  const [date, setDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<"month" | "day" | "agenda">("month");
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Filter events for the selected date
  const todayEvents = events.filter(event => 
    event.date.getDate() === selectedDate.getDate() && 
    event.date.getMonth() === selectedDate.getMonth() && 
    event.date.getFullYear() === selectedDate.getFullYear()
  );

  // Function to handle month navigation
  const navigateMonth = (direction: 'next' | 'prev') => {
    setDate(direction === 'next' ? addMonths(date, 1) : subMonths(date, 1));
  };

  const getEventTypeColor = (type: string) => {
    switch(type) {
      case 'inventory': return 'bg-blue-100 border-blue-400 text-blue-700';
      case 'meeting': return 'bg-purple-100 border-purple-400 text-purple-700';
      case 'financial': return 'bg-green-100 border-green-400 text-green-700';
      case 'training': return 'bg-orange-100 border-orange-400 text-orange-700';
      case 'planning': return 'bg-pink-100 border-pink-400 text-pink-700';
      default: return 'bg-gray-100 border-gray-400 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Calendar</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={() => setViewMode("month")}>Month</Button>
          <Button variant="outline" size="sm" onClick={() => setViewMode("day")}>Day</Button>
          <Button variant="outline" size="sm" onClick={() => setViewMode("agenda")}>Agenda</Button>
          <Button variant="outline" size="sm" onClick={() => setDate(new Date())}>Today</Button>
          <Button variant="outline" size="icon" onClick={() => navigateMonth('prev')}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => navigateMonth('next')}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs value={viewMode} onValueChange={(val) => setViewMode(val as "month" | "day" | "agenda")}>
        <TabsContent value="month" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{format(date, 'MMMM yyyy')}</CardTitle>
              <CardDescription>View and manage your schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={(date) => setSelectedDate(date || new Date())}
                className="rounded-md border"
                month={date}
                showOutsideDays={false}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Events for {format(selectedDate, 'MMMM d, yyyy')}</CardTitle>
            </CardHeader>
            <CardContent>
              {todayEvents.length > 0 ? (
                <div className="space-y-4">
                  {todayEvents.map(event => (
                    <div 
                      key={event.id} 
                      className={`p-3 rounded-md border-l-4 ${getEventTypeColor(event.type)}`}
                    >
                      <div className="font-medium">{event.title}</div>
                      <div className="text-sm text-muted-foreground">{event.time}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  No events scheduled for this day.
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="day" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Daily Schedule - {format(selectedDate, 'MMMM d, yyyy')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {Array.from({ length: 12 }).map((_, index) => {
                  const hour = index + 8; // Start from 8 AM
                  const hourEvents = todayEvents.filter(event => {
                    const startHour = parseInt(event.time.split(':')[0]);
                    return startHour === hour;
                  });

                  return (
                    <div key={index} className="grid grid-cols-12 py-2 border-t">
                      <div className="col-span-1 text-sm text-muted-foreground">
                        {hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
                      </div>
                      <div className="col-span-11">
                        {hourEvents.length > 0 ? (
                          hourEvents.map(event => (
                            <div 
                              key={event.id} 
                              className={`p-2 rounded-md mb-1 ${getEventTypeColor(event.type)}`}
                            >
                              <div className="font-medium">{event.title}</div>
                              <div className="text-xs">{event.time}</div>
                            </div>
                          ))
                        ) : (
                          <div className="h-8"></div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="agenda" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {events.sort((a, b) => a.date.getTime() - b.date.getTime()).map(event => (
                  <div 
                    key={event.id} 
                    className="flex items-start p-3 rounded-md border"
                  >
                    <div className={`w-2 h-full rounded-full mr-3 ${event.type === 'inventory' ? 'bg-blue-500' : event.type === 'meeting' ? 'bg-purple-500' : event.type === 'financial' ? 'bg-green-500' : event.type === 'training' ? 'bg-orange-500' : 'bg-pink-500'}`}></div>
                    <div className="flex-1">
                      <div className="font-medium">{event.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {format(event.date, 'MMMM d, yyyy')} • {event.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CalendarPage;
