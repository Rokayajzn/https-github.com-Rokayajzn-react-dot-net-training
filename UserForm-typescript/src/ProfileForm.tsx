import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import InputAdornment from '@mui/material/InputAdornment';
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

//add zod validation for url and platform array
const socialLinkSchema = z.object({
  platform: z.string().min(1, "Platform is required"),
  url: z
    .string()
    .optional()
    .refine((val) => !val || /^https?:\/\/\S+$/.test(val), {
      message: "URL must be a valid URL, e.g., https://example.com",
    }),
});

// define elemnts type in form using zod 
const formSchema = z
  .object({
    firstName: z.string().min(1, "First Name is required"),
    lastName: z.string().min(1, "Last Name is required"),
    email: z
      .string()
      .min(1, "Email is required")
      .refine(
        (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
        { message: "Email must contain '@' and '.' in the correct order" }
      ),
    phone: z
      .string()
      .optional()
      .refine((val) => !val || /^[0-7]{8}$/.test(val), {
        message: "Phone must be 8 digits",
      }),
    street: z.string().optional(),
    city: z.string().optional(),
    zipCode: z.string().optional(),
    isSubscribed: z.boolean(),
    preferences: z.string().optional(),
    socialLinks: z.array(socialLinkSchema),
  })
  .refine(  //
    (data) => !data.isSubscribed || (data.isSubscribed && data.preferences),
    {
      message: "Preferences are required when subscribed",
      path: ["preferences"],
    }
  );

// gives the typescript type of data in form according to zod 
type FormValues = z.infer<typeof formSchema>;

function UserForm() {
//to make validation using zod to the orm elemnt use resolve
  const { register, control, handleSubmit, watch, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema), mode: "onChange",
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

//array from FormData controler is bukd in move in each index field and make append or remove 
  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks",
  });

  const isSubscribed = watch("isSubscribed"); 
  const socialLinks = watch("socialLinks");   

 
  useEffect(() => {
    console.log("Updated Social Links:", socialLinks);
  }, [socialLinks]);

//if resolve zode return true means the validation done and every think correct return the data of the form 
  const onSubmit = (data: FormValues) => {
    console.log("Form Data:", data);
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <Container maxWidth="md">
      {/* //handleSubmit weh use click submit call handleSubmit this function check the zod resolve of validation if tur call the onSubmit  */}
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        {/* قسم بيانات المستخدم */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6">User Details</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="First Name"
                fullWidth
                {...register("firstName")}
                error={!!errors.firstName}
                helperText={errors.firstName?.message}
 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Last Name"
                fullWidth
                {...register("lastName")}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}

              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                fullWidth
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
       slotProps={{
    input: {
      endAdornment: (
        <InputAdornment position="end">
          {errors.email ? (
            <CancelIcon color="error" />
          ) : watch("email") ? (
            <CheckCircleIcon color="success" />
          ) : null}
        </InputAdornment>
      ),
    },
  }}         />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone (Optional)"
                fullWidth
                {...register("phone")}
                error={!!errors.phone}
                helperText={errors.phone?.message}

              />
            </Grid>
          </Grid>
        </Paper>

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

        {/* قسم Social Links الديناميكي */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6">Social Media</Typography>
          {fields.map((item, index) => (
            <Grid container spacing={2} key={item.id} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Platform"
                  placeholder="e.g., LinkedIn, GitHub"
                  fullWidth
                  {...register(`socialLinks.${index}.platform` as const)}

                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="URL"
                  placeholder="https://"
                  fullWidth
                  {...register(`socialLinks.${index}.url` as const)}
                  error={!!errors.socialLinks?.[index]?.url}
                  helperText={errors.socialLinks?.[index]?.url?.message}
    
                />
              </Grid>
              <Grid item xs={12}>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => remove(index)}
                >
                  Remove
                </Button>
              </Grid>
            </Grid>
          ))}
          <Button
            variant="contained"
            onClick={() => append({ platform: "", url: "" })}
            color="success"
          >
            Add Social Link
          </Button>
        </Paper>

        {/* خيار الاشتراك في النشرة */}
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
                 error={!!errors.preferences}
    helperText={errors.preferences?.message}
              sx={{ mt: 2 }}
            />
          </>
        )}

        <Box sx={{ mt: 3 }}>
          <Button type="submit" variant="contained"  disabled={Object.keys(errors).length > 0}sx={{ mr: 2 }}>
            Save
          </Button>
          <Button type="reset" variant="outlined">
            Reset
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default UserForm;
