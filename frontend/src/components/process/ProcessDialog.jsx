import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from "@mui/material";

import ProcessForm from "./ProcessForm";

export default function ProcessDialog({

    open,

    title,

    form,

    onChange,

    onClose,

    onSave,

}) {

    return (

        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
        >

            <DialogTitle>

                {title}

            </DialogTitle>

            <DialogContent>

                <ProcessForm
                    form={form}
                    onChange={onChange}
                />

            </DialogContent>

            <DialogActions>

                <Button
                    onClick={onClose}
                >
                    Cancelar
                </Button>

                <Button
                    variant="contained"
                    onClick={onSave}
                >
                    Guardar
                </Button>

            </DialogActions>

        </Dialog>

    );

}