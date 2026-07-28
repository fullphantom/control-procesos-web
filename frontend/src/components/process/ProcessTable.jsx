import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    CircularProgress,
    Box,
} from "@mui/material";

export default function ProcessTable({

    processes,

    pagination,

    loading,

    onPageChange,

}) {

    const handleChangePage = (event, newPage) => {

        onPageChange(
            newPage + 1,
            pagination.size
        );

    };

    const handleRowsPerPageChange = (event) => {

        onPageChange(
            1,
            parseInt(event.target.value)
        );

    };

    if (loading) {

        return (

            <Box
                display="flex"
                justifyContent="center"
                mt={4}
            >

                <CircularProgress />

            </Box>

        );

    }

    return (

        <Paper>

            <TableContainer>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>ID</TableCell>

                            <TableCell>Tema</TableCell>

                            <TableCell>Fecha</TableCell>

                            <TableCell>Estado</TableCell>

                            <TableCell>Bandeja</TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {processes.map((process) => (

                            <TableRow key={process.id}>

                                <TableCell>{process.id}</TableCell>

                                <TableCell>{process.tema}</TableCell>

                                <TableCell>{process.fecha}</TableCell>

                                <TableCell>{process.estado}</TableCell>

                                <TableCell>{process.bandeja}</TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </TableContainer>

            <TablePagination

                component="div"

                count={pagination.total}

                page={pagination.page - 1}

                rowsPerPage={pagination.size}

                onPageChange={handleChangePage}

                onRowsPerPageChange={handleRowsPerPageChange}

                rowsPerPageOptions={[5, 10, 20, 50]}

            />

        </Paper>

    );

}