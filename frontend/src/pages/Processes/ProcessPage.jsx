import { useEffect, useState } from "react";

import ProcessTable from "../../components/process/ProcessTable";
import { getProcesses } from "../../services/processService";

export default function ProcessPage() {

    const [processes, setProcesses] = useState([]);
    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        size: 10,
        pages: 1,
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProcesses();
    }, []);

    async function loadProcesses(page = 1, size = 10) {

        try {

            setLoading(true);

            const response = await getProcesses({
                page,
                size,
            });

            setProcesses(response.data.items);

            setPagination({
                total: response.data.total,
                page: response.data.page,
                size: response.data.size,
                pages: response.data.pages,
            });

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    }

    return (
        <ProcessTable
            processes={processes}
            pagination={pagination}
            loading={loading}
            onPageChange={loadProcesses}
        />
    );
}