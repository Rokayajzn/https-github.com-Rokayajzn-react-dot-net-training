import React from "react";
import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Container,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
  Box,
  Grid,
  Paper,
} from "@mui/material";

function UserForm() {
  const { register, control, handleSubmit, watch, formState: { errors }  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      street: "",
      city: "",
      zipCode: "",
      isSubscribed: false,
      preferences: "",
      socialLinks: [{ platform: "", url: "" }],
    },
  });



  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks",
  });

  const isSubscribed = watch("isSubscribed");

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert(JSON.stringify(data, null, 2));
  };

  const socialLinks = watch("socialLinks");

  useEffect(() => {
    console.log("Updated Social Links:", socialLinks);
  }, [socialLinks]);

  return (
    <Container maxWidth="md">
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        {/* User Details */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6">User Details</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="First Name"
                fullWidth
                {...register("firstName", { required: true })}
                error={!!errors.firstName}
                helperText={errors.firstName && "First Name is required"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Last Name"
                fullWidth
                {...register("lastName", { required: true })}
                error={!!errors.lastName}
                helperText={errors.lastName && "Last Name is required"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                fullWidth
                {...register("email", { required: true })}
                error={!!errors.email}
                helperText={errors.email && "Email is required"}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone (Optional)"
                fullWidth
                {...register("phone")}
              />
            </Grid>
          </Grid>
        </Paper>

        {/* Address */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6">Address</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField label="Street" fullWidth {...register("street")} />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField label="City" fullWidth {...register("city")} />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField label="ZIP Code" fullWidth {...register("zipCode")} />
            </Grid>
          </Grid>
        </Paper>

        {/* Social Media */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6">Social Media</Typography>
          {fields.map((item, index) => (
            <Grid container spacing={2} key={item.id} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Platform"
                  placeholder="e.g., LinkedIn, GitHub"
                  fullWidth
                  {...register(`socialLinks.${index}.platform`)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="URL"
                  placeholder="https://"
                  fullWidth
                  {...register(`socialLinks.${index}.url`)}
                />
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" color="error" onClick={() => remove(index)}>
                  Remove
                </Button>
              </Grid>
            </Grid>
          ))}
          <Button variant="contained" onClick={() => append({ platform: "", url: "" })}>
            Add Social Link
          </Button>
        </Paper>

        {/* Subscribe Checkbox */}
        <FormControlLabel
          control={<Checkbox {...register("isSubscribed")} />}
          label="Subscribe to Newsletter"
        />

        {isSubscribed && (
          <>
            <TextField
              label="Newsletter Preferences"
              placeholder="e.g., daily news, weekly digest"
              fullWidth
              {...register("preferences")}
            />
            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={() => console.log("Newsletter Preferences:", watch("preferences"))}
            >
              Save Preferences
            </Button>
          </>
        )}

<button type="submit">save</button>
<button type="reset">reset</button>
      </Box>
    </Container>
  );
}

export default UserForm;
