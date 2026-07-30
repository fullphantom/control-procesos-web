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
import {
    createProcess,
    updateProcess,
} from "../../services/processService";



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
    const [editingProcess, setEditingProcess] = useState(null);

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

        setEditingProcess(null);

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
        setEditingProcess(null);
    }

    function handleEdit(process) {

        setEditingProcess(process);

        setForm({
            tema: process.tema,
            fecha: process.fecha,
            avance: process.avance,
            orfeo: process.orfeo,
            bandeja: process.bandeja,
            estado: process.estado,
            orden: process.orden,
            estado_flujo: process.estado_flujo,
        });

        setOpenDialog(true);

    }

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((prev) => ({
            ...prev,
            [name]: name === "orden"
                ? Number(value)
                : value,
        }));
    }

    async function handleSave() {

        try {

            if (editingProcess) {

                await updateProcess(
                    editingProcess.id,
                    form,
                );

                console.log("Proceso actualizado");

            } else {

                await createProcess(form);

                console.log("Proceso creado");

            }

            handleCloseDialog();

            await loadProcesses(
                pagination.page,
                pagination.size,
            );

        } catch (error) {

            console.error(error);

        }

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
                onEdit={handleEdit}
            />

            <ProcessDialog
                open={openDialog}
                title={
                    editingProcess
                        ? "Editar Proceso"
                        : "Nuevo Proceso"
                }
                form={form}
                onChange={handleChange}
                onClose={handleCloseDialog}
                onSave={handleSave}
            />

        </>
    );
}