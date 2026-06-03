import { useCreate, useNotify, useRefresh } from "react-admin";
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Alert,
} from "@mui/material";

export const QuickInternCreate = () => {
  const [open, setOpen] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [managerId, setManagerId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [create, { isPending, error }] = useCreate();
  const notify = useNotify();
  const refresh = useRefresh();

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!firstName.trim()) newErrors.firstName = "Le prénom est obligatoire";
    if (!lastName.trim()) newErrors.lastName = "Le nom est obligatoire";
    if (!email.trim()) newErrors.email = "L'email est obligatoire";
    if (!department.trim())
      newErrors.department = "Le département est obligatoire";
    if (!managerId) newErrors.managerId = "Le manager est obligatoire";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    create(
      "interns",
      {
        data: {
          firstName,
          lastName,
          email,
          department,
          managerId: Number(managerId),
          remuneration: 0,
          isRemunerate: false,
        },
      },
      {
        onSuccess: () => {
          notify("Stagiaire créé avec succès", { type: "success" });
          refresh();
          setOpen(false);
          setFirstName("");
          setLastName("");
          setEmail("");
          setDepartment("");
          setManagerId("");
          setErrors({});
        },
      },
    );
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>Ajouter stagiaire rapide</Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Nouveau stagiaire</DialogTitle>
        <DialogContent>
          <TextField
            label="Prénom"
            fullWidth
            margin="normal"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            error={!!errors.firstName}
            helperText={errors.firstName}
          />
          <TextField
            label="Nom"
            fullWidth
            margin="normal"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            error={!!errors.lastName}
            helperText={errors.lastName}
          />
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            label="Département"
            fullWidth
            margin="normal"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            error={!!errors.department}
            helperText={errors.department}
          />
          <TextField
            label="Manager ID"
            fullWidth
            margin="normal"
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
            error={!!errors.managerId}
            helperText={errors.managerId}
          />
          {error instanceof Error && (
            <Alert severity="error">{error.message}</Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button disabled={isPending} onClick={handleSubmit}>
            Créer
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
