import { useEffect, useState } from "react";

import {
    getSchedule,
    createSchedule,
    deleteSchedule,
    updateSchedule
} from "../services/scheduleService";

function useSchedule(){
    const [schedule, setSchedule] = useState([]);

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {
        loadSchedule();
    }, []);

    async function loadSchedule(){
        try{
            setIsLoading(true);
            setError(null);

            const data = await getSchedule();

            setSchedule(data);
        } catch(error){
            console.error(error);
            setError("Unable to load schedule.");
        } finally {
            setIsLoading(false);
        }
    }

    async function addScheduleEntry(scheduleEntry){
        try{
            const newEntry = await createSchedule(scheduleEntry);

            setSchedule(currentSchedule => [
                ...currentSchedule, 
                newEntry
            ]);
        } catch {
            console.error(error);
            setError("Unable to add schedule entry.");
        }
    }

    async function removeScheduleEntry(id){
        try{
            await deleteSchedule(id);

            setSchedule(currentSchedule => currentSchedule.filter(entry => entry.id !== id));
        } catch(error){
            console.error(error);

            setError("Unable to delete schedule entry.");
        }
    }

    async function editScheduleEntry(id, scheduleEntry) {
        try{
            const updateEntry = await updateSchedule(id, scheduleEntry);

            setSchedule(currentSchedule => currentSchedule.map(entry => entry.id === id ? {
                ...entry,
                updateEntry
            } : entry) );
        } catch(error){
            console.error(error);
            setError("Unable to update schedule entry.");
        }
    }

    return {
        schedule,
        isLoading,
        error,
        addScheduleEntry,
        removeScheduleEntry,
        editScheduleEntry
    };
}

export default useSchedule;