import { useState } from "react";

import {
    Box,
    Button,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import ProcessTable from "../../components/process/ProcessTable";
import ProcessDialog from "../../components/process/ProcessDialog";

import useProcesses from "../../hooks/useProcesses";

export default function ProcessPage() {

    const {
        processes,
        pagination,
        loading,
        search,
        setSearch,
        loadProcesses,
    } = useProcesses();
   
    const [openDialog, setOpenDialog] = useState(false);

    const [form, setForm] = useState({
        tema: "",
        fecha: "",
        avance: "",
        orfeo: "",
        bandeja: "",
        estado: "PENDIENTE",
        orden: 1,
        estado_flujo: "PROCESOS",
    });

    function handleOpenDialog() {
        setForm({
            tema: "",
            fecha: "",
            avance: "",
            orfeo: "",
            bandeja: "",
            estado: "PENDIENTE",
            orden: 1,
            estado_flujo: "PROCESOS",
        });

        setOpenDialog(true);
    }

    function handleCloseDialog() {
        setOpenDialog(false);
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

   
    return (
        <>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >

                <Typography variant="h4">
                    Procesos
                </Typography>

                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={handleOpenDialog}
                >
                    Nuevo Proceso
                </Button>

            </Box>

            <Box mb={3}>

                <TextField
                    fullWidth
                    label="Buscar proceso"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </Box>

            <ProcessTable
                processes={processes}
                pagination={pagination}
                loading={loading}
                onPageChange={loadProcesses}
            />

            <ProcessDialog
                open={openDialog}
                title="Nuevo Proceso"
                form={form}
                onChange={handleChange}
                onClose={handleCloseDialog}
                onSave={() => {}}
            />

        </>
    );
}