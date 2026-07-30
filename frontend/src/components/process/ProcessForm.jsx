import {
    Grid,
    MenuItem,
    TextField,
} from "@mui/material";

export default function ProcessForm({

    form,

    onChange,

}) {

    return (

        <Grid
            container
            spacing={2}
            mt={1}
        >

            <Grid size={12}>

                <TextField
                    fullWidth
                    label="Tema"
                    name="tema"
                    value={form.tema}
                    onChange={onChange}
                />

            </Grid>

            <Grid size={12}>

                <TextField
                    fullWidth
                    label="Fecha"
                    type="date"
                    name="fecha"
                    value={form.fecha}
                    onChange={onChange}
                    slotProps={{
                        inputLabel: {
                            shrink: true,
                        },
                    }}
                />

            </Grid>

            <Grid size={12}>

                <TextField
                    fullWidth
                    label="Avance"
                    multiline
                    rows={4}
                    name="avance"
                    value={form.avance}
                    onChange={onChange}
                />

            </Grid>

            <Grid size={6}>

                <TextField
                    fullWidth
                    label="Orfeo"
                    name="orfeo"
                    value={form.orfeo}
                    onChange={onChange}
                />

            </Grid>

            <Grid size={6}>

                <TextField
                    fullWidth
                    label="Bandeja"
                    name="bandeja"
                    value={form.bandeja}
                    onChange={onChange}
                />

            </Grid>

            <Grid size={6}>

                <TextField
                    select
                    fullWidth
                    label="Flujo"
                    name="estado_flujo"
                    value={form.estado_flujo}
                    onChange={onChange}
                >

                    <MenuItem value="PROCESOS">
                        Procesos
                    </MenuItem>

                    <MenuItem value="CONTRATACION">
                        Contratación
                    </MenuItem>

                    <MenuItem value="PROYECTOS">
                        Proyectos
                    </MenuItem>

                </TextField>

            </Grid>

            <Grid size={6}>

                <TextField
                    select
                    fullWidth
                    label="Estado"
                    name="estado"
                    value={form.estado}
                    onChange={onChange}
                >

                    <MenuItem value="PENDIENTE">
                        Pendiente
                    </MenuItem>

                    <MenuItem value="EN PROCESO">
                        En proceso
                    </MenuItem>

                    <MenuItem value="FINALIZADO">
                        Finalizado
                    </MenuItem>

                </TextField>

            </Grid>

            <Grid size={6}>

                <TextField
                    fullWidth
                    type="number"
                    label="Orden"
                    name="orden"
                    value={form.orden}
                    onChange={onChange}
                />

            </Grid>

        </Grid>

    );

}