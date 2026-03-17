"use client";

import { useState, useEffect, useCallback } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc, Timestamp } from "firebase/firestore";
import { db, ensureAnonymousAuth } from "@/lib/firebase";
import { PageHeader } from "@/components/shared/page-header";
import { ChevronLeft, ChevronRight, Plus, X, Calendar as CalendarIcon } from "lucide-react";

interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO date string
  type: "birthday" | "anniversary" | "reunion" | "gathering";
  description?: string;
}

const eventColors = {
  birthday: "bg-accent",
  anniversary: "bg-secondary",
  reunion: "bg-primary",
  gathering: "bg-yellow-400",
};

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", date: "", type: "gathering" as CalendarEvent["type"], description: "" });
  const [loading, setLoading] = useState(true);

  const loadEvents = useCallback(async () => {
    try {
      await ensureAnonymousAuth();
      const snapshot = await getDocs(collection(db, "events"));
      const eventList = snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as CalendarEvent[];
      setEvents(eventList);
    } catch (err) {
      console.error("Failed to load events:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadEvents(); }, [loadEvents]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const getDayEvents = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return events.filter((e) => e.date === dateStr);
  };

  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.title || !newEvent.date) return;
    try {
      await ensureAnonymousAuth();
      await addDoc(collection(db, "events"), {
        title: newEvent.title,
        date: newEvent.date,
        type: newEvent.type,
        description: newEvent.description || undefined,
      });
      setNewEvent({ title: "", date: "", type: "gathering", description: "" });
      setShowAddForm(false);
      await loadEvents();
    } catch (err) {
      console.error("Failed to add event:", err);
    }
  };

  const selectedDayEvents = selectedDay ? events.filter((e) => e.date === selectedDay) : [];

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="Calendar"
          title="Family Events"
          description="Birthdays, anniversaries, reunions, and gatherings."
        />

        {/* Controls */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="p-2 rounded-lg hover:bg-white/5 text-text-secondary transition-colors">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <h2 className="text-xl font-bold text-text-primary">{months[month]} {year}</h2>
            <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="p-2 rounded-lg hover:bg-white/5 text-text-secondary transition-colors">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
          >
            <Plus className="h-4 w-4" /> Add Event
          </button>
        </div>

        {/* Add event form */}
        {showAddForm && (
          <form onSubmit={handleAddEvent} className="mb-8 p-6 rounded-xl bg-background-mid border border-border space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} placeholder="Event title" className="px-4 py-2 rounded-lg bg-background-deep border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50" required />
              <input type="date" value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} className="px-4 py-2 rounded-lg bg-background-deep border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50" required />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <select value={newEvent.type} onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value as CalendarEvent["type"] })} className="px-4 py-2 rounded-lg bg-background-deep border border-border text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="reunion">Reunion</option>
                <option value="gathering">Gathering</option>
              </select>
              <input type="text" value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} placeholder="Description (optional)" className="px-4 py-2 rounded-lg bg-background-deep border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50" />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all">Add</button>
              <button type="button" onClick={() => setShowAddForm(false)} className="px-4 py-2 rounded-lg border border-border text-text-secondary hover:text-text-primary transition-colors">Cancel</button>
            </div>
          </form>
        )}

        {/* Calendar grid */}
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="grid grid-cols-7 bg-background-mid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="p-3 text-center text-text-muted text-xs font-medium uppercase tracking-wider border-b border-border">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} className="p-3 min-h-[80px] border-b border-r border-border bg-background-deep/50" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
              const dayEvents = getDayEvents(day);
              const isToday = dateStr === new Date().toISOString().slice(0, 10);

              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(dateStr === selectedDay ? null : dateStr)}
                  className={`p-2 min-h-[80px] border-b border-r border-border text-left transition-colors hover:bg-white/5 ${
                    selectedDay === dateStr ? "bg-primary/10" : ""
                  }`}
                >
                  <span className={`text-sm font-medium ${isToday ? "text-primary font-bold" : "text-text-secondary"}`}>
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <div key={ev.id} className={`text-xs px-1.5 py-0.5 rounded ${eventColors[ev.type]} text-background-deep font-medium truncate`}>
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-xs text-text-muted">+{dayEvents.length - 2} more</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected day events */}
        {selectedDay && selectedDayEvents.length > 0 && (
          <div className="mt-6 p-6 rounded-xl bg-background-mid border border-border">
            <h3 className="text-lg font-bold text-text-primary mb-4">
              Events on {new Date(selectedDay + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </h3>
            <div className="space-y-3">
              {selectedDayEvents.map((ev) => (
                <div key={ev.id} className="flex items-start gap-3 p-3 rounded-lg bg-background-deep/50">
                  <div className={`h-3 w-3 rounded-full mt-1.5 ${eventColors[ev.type]}`} />
                  <div>
                    <p className="font-medium text-text-primary">{ev.title}</p>
                    <p className="text-text-muted text-xs capitalize">{ev.type}</p>
                    {ev.description && <p className="text-text-secondary text-sm mt-1">{ev.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
