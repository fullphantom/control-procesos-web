import {
    IconButton,
    Tooltip,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
    Box,
    Chip,
    CircularProgress,
} from "@mui/material";

import {
    DataGrid,
} from "@mui/x-data-grid";

export default function ProcessTable({

    processes,
    pagination,
    loading,
    onPageChange,

    onView,
    onEdit,
    onDelete,

}) {

    const columns = [

        {
            field: "id",
            headerName: "ID",
            width: 90,
        },

        {
            field: "tema",
            headerName: "Tema",
            flex: 2,
        },

        {
            field: "fecha",
            headerName: "Fecha",
            width: 130,
        },

        {
            field: "bandeja",
            headerName: "Bandeja",
            width: 170,
        },

        {
            field: "estado",
            headerName: "Estado",
            width: 170,

            renderCell: (params) => {

                let color = "default";

                switch (params.value) {

                    case "EN PROCESO":
                        color = "warning";
                        break;

                    case "FINALIZADO":
                        color = "success";
                        break;

                    case "PENDIENTE":
                        color = "error";
                        break;

                    default:
                        color = "default";

                }

                return (

                    <Chip
                        label={params.value}
                        color={color}
                        size="small"
                    />

                );

            },

        },

        {
            field: "acciones",
            headerName: "Acciones",
            width: 170,
            sortable: false,
            filterable: false,

            renderCell: (params) => (

                <>

                    <Tooltip title="Ver">

                        <IconButton
                            color="primary"
                            onClick={() => onView(params.row)}
                        >
                            <VisibilityIcon />
                        </IconButton>

                    </Tooltip>

                    <Tooltip title="Editar">

                        <IconButton
                            color="warning"
                            onClick={() => onEdit(params.row)}
                        >
                            <EditIcon />
                        </IconButton>

                    </Tooltip>

                    <Tooltip title="Eliminar">

                        <IconButton
                            color="error"
                            onClick={() => onDelete(params.row)}
                        >
                            <DeleteIcon />
                        </IconButton>

                    </Tooltip>

                </>

            ),
        },

    ];

    if (loading) {

        return (

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 5,
                }}
            >
                <CircularProgress />
            </Box>

        );

    }

    return (

        <Box sx={{ height: 600, width: "100%" }}>

            <DataGrid

                rows={processes}

                columns={columns}

                rowCount={pagination.total}

                paginationMode="server"

                paginationModel={{
                    page: pagination.page - 1,
                    pageSize: pagination.size,
                }}

                onPaginationModelChange={(model) => {

                    onPageChange(
                        model.page + 1,
                        model.pageSize,
                    );

                }}

                pageSizeOptions={[5, 10, 20, 50]}

                disableRowSelectionOnClick

            />

        </Box>

    );

}