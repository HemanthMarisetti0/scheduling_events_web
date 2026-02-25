import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Typography,
  IconButton,
  Divider,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import EventIcon from "@mui/icons-material/Event";
import DescriptionIcon from "@mui/icons-material/Description";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

import { useCalendarControllerCreateEvent } from "../api/generated";
import { useFormik } from "formik";
import { formatToISO } from "../lib/shared/formatters";

interface Props {
  open: boolean;
  onClose: () => void;
}

const CreateEventDialog = ({ open, onClose }: Props) => {
  const { mutateAsync, isPending } = useCalendarControllerCreateEvent();

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      start: "",
      end: "",
    },
    onSubmit: async (values, { resetForm }) => {
      try {
        await mutateAsync({
          data: {
            ...values,
            start: formatToISO(values.start),
            end: formatToISO(values.end),
          },
        });

        resetForm();
        onClose();
      } catch (error) {
        console.error("Create event failed:", error);
      }
    },
  });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 4,
          p: 1,
        },
      }}
    >
      {/* Header */}
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6" fontWeight={600}>
            Create New Event
          </Typography>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <Divider />

      <form onSubmit={formik.handleSubmit}>
        <DialogContent sx={{ pt: 3 }}>
          <Stack spacing={3}>
            <TextField
              label="Event Title"
              name="title"
              fullWidth
              value={formik.values.title}
              onChange={formik.handleChange}
              InputProps={{
                startAdornment: (
                  <EventIcon sx={{ mr: 1, color: "action.active" }} />
                ),
              }}
            />

            <TextField
              label="Description"
              name="description"
              fullWidth
              multiline
              rows={3}
              value={formik.values.description}
              onChange={formik.handleChange}
              InputProps={{
                startAdornment: (
                  <DescriptionIcon sx={{ mr: 1, color: "action.active" }} />
                ),
              }}
            />

            <Stack direction="row" spacing={2}>
              <TextField
                label="Start"
                name="start"
                type="datetime-local"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={formik.values.start}
                onChange={formik.handleChange}
                InputProps={{
                  startAdornment: (
                    <AccessTimeIcon
                      sx={{ mr: 1, color: "action.active" }}
                    />
                  ),
                }}
              />

              <TextField
                label="End"
                name="end"
                type="datetime-local"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={formik.values.end}
                onChange={formik.handleChange}
                InputProps={{
                  startAdornment: (
                    <AccessTimeIcon
                      sx={{ mr: 1, color: "action.active" }}
                    />
                  ),
                }}
              />
            </Stack>
          </Stack>
        </DialogContent>

        <Divider />

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={onClose}
            variant="outlined"
            sx={{ borderRadius: 3 }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={isPending}
            sx={{
              borderRadius: 3,
              px: 3,
              fontWeight: 600,
            }}
          >
            {isPending ? "Creating..." : "Create Event"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateEventDialog;