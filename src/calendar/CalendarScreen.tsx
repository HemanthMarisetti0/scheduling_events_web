import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useCalendarControllerGetEvents } from "../api/generated";
import {
  Box,
  CircularProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
} from "@mui/material";
import CreateEventDialog from "./CreateEventDialog";

export interface GoogleCalendarEvent {
  id: string;
  summary: string;
  description?: string;
  htmlLink: string;
  start: {
    date?: string;
    dateTime?: string;
  };
  end: {
    date?: string;
    dateTime?: string;
  };
}

const CalendarScreen = () => {
  const { data, isLoading, refetch } = useCalendarControllerGetEvents();

  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  const rawEvents = (data as any) ?? [];

  const events = rawEvents.map((event: GoogleCalendarEvent) => ({
    id: event.id,
    title: event.summary,
    start: event.start?.date || event.start?.dateTime,
    end: event.end?.date || event.end?.dateTime,
    allDay: !!event.start?.date,
    extendedProps: {
      description: event.description,
      htmlLink: event.htmlLink,
    },
  }));

  console.log("events", events);

  return (
    <Box p={3}>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        customButtons={{
          refreshButton: {
            text: "Refresh",
            click: () => {
              refetch();
            },
          },
          createEventButton: {
            text: "Create Event",
            click: () => {
              setOpenCreateDialog(true);
            },
          },
        }}
        headerToolbar={{
          left: "prev,next today refreshButton createEventButton",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        events={events}
        height="80vh"
        eventClick={(info) => {
          info.jsEvent.preventDefault();
          setSelectedEvent(info.event);
        }}
      />

      {/* 🔥 Popup Modal */}
      <Dialog open={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        <DialogTitle>{selectedEvent?.title}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" gutterBottom>
            Start: {selectedEvent?.start?.toString()}
          </Typography>
          <Typography variant="body2" gutterBottom>
            End: {selectedEvent?.end?.toString()}
          </Typography>
          <Typography variant="body2" gutterBottom>
            {selectedEvent?.extendedProps?.description}
          </Typography>

          <Button
            sx={{ mt: 2 }}
            variant="outlined"
            onClick={() =>
              window.open(selectedEvent?.extendedProps?.htmlLink, "_blank")
            }>
            Open in Google Calendar
          </Button>
        </DialogContent>
      </Dialog>
      <CreateEventDialog
        open={openCreateDialog}
        onClose={() => setOpenCreateDialog(false)}
      />
    </Box>
  );
};

export default CalendarScreen;
