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
    deleteProcess,
} from "../../services/processService";

import Swal from "sweetalert2";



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

    async function handleDelete(process) {

        const result = await Swal.fire({
            title: "¿Eliminar proceso?",
            text: "Esta acción no se puede deshacer.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Eliminar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#d33",
        });

        if (!result.isConfirmed) return;

        try {

            await deleteProcess(process.id);

            await Swal.fire({
                icon: "success",
                title: "Proceso eliminado",
                timer: 1500,
                showConfirmButton: false,
            });

            await loadProcesses(
                pagination.page,
                pagination.size,
            );

        } catch (error) {

            console.error(error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No fue posible eliminar el proceso.",
            });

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
                onDelete={handleDelete}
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