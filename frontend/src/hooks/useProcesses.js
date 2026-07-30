import { useEffect, useState } from "react";

import { getProcesses } from "../services/processService";

const DEFAULT_PAGE_SIZE = 10;

export default function useProcesses() {

    const [processes, setProcesses] = useState([]);

    const [pagination, setPagination] = useState({
        total: 0,
        page: 1,
        size: DEFAULT_PAGE_SIZE,
        pages: 1,
    });

    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");

    async function loadProcesses(
        page = 1,
        size = DEFAULT_PAGE_SIZE,
    ) {

        try {

            setLoading(true);

            const response = await getProcesses({
                page,
                size,
                search,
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

    useEffect(() => {
        loadProcesses();
    }, []);

    useEffect(() => {

        const timer = setTimeout(() => {
            loadProcesses(1, pagination.size);
        }, 500);

        return () => clearTimeout(timer);

    }, [search]);

    return {
        processes,
        setProcesses,

        pagination,
        setPagination,

        loading,
        setLoading,

        search,
        setSearch,

        loadProcesses,
    };

}